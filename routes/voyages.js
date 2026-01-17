const express = require('express');
const router = express.Router();
const Voyage = require('../models/Voyage');
const Timeline = require('../models/Timeline');
const Character = require('../models/Character');

router.post('/reserver', async (req, res, next) => {
  try {
    const { userId, timeline, character, travelDate } = req.body;

    if (!userId || !timeline || !character || !travelDate) {
      return res.status(400).json({ message: 'Champs manquants' });
    }

 
    const tl = await Timeline.findById(timeline);
    if (!tl || tl.virtualLock) {
      return res.status(400).json({ message: 'Timeline invalide ou désactivée' });
    }

    
    const ch = await Character.findById(character);
    if (!ch || ch.virtualLock) {
      return res.status(400).json({ message: 'Personnage invalide ou désactivé' });
    }


    if (String(ch.timeline) !== String(timeline)) {
      return res.status(400).json({ message: 'Le personnage ne correspond pas à la timeline' });
    }

   
    const now = new Date();
    const futureCount = await Voyage.countDocuments({
      userId,
      travelDate: { $gte: now },
      status: 'Confirmé',
      virtualLock: false
    });

    if (futureCount >= 3) {
      return res.status(400).json({ message: 'Limite atteinte : 3 voyages futurs maximum' });
    }

    const voyage = await Voyage.create({
      userId,
      timeline,
      character,
      travelDate
    });

    res.status(201).json({ message: 'Voyage réservé', voyage });
  } catch (err) {
    next(err);
  }
});


router.get('/historique/:userId', async (req, res, next) => {
  try {
    const voyages = await Voyage.find({
      userId: req.params.userId,
      virtualLock: false
    })
      .sort({ travelDate: -1 })
      .populate('timeline')
      .populate('character');

    res.json(voyages);
  } catch (err) {
    next(err);
  }
});


router.post('/:id/annuler', async (req, res, next) => {
  try {
    const voyage = await Voyage.findById(req.params.id);
    if (!voyage || voyage.virtualLock) {
      return res.status(404).json({ message: 'Voyage introuvable' });
    }

    voyage.status = 'Annulé';
    voyage.virtualLock = true;
    await voyage.save();

    res.json({ message: 'Voyage annulé', voyage });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
