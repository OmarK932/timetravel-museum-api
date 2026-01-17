const express = require('express');
const router = express.Router();
const Artefact = require('../models/Artefact');
const Timeline = require('../models/Timeline');
const Character = require('../models/Character');


router.post('/', async (req, res, next) => {
  try {
    const { timeline, originCharacter } = req.body;

    const tl = await Timeline.findById(timeline);
    if (!tl || tl.virtualLock) {
      return res.status(400).json({ message: 'Timeline invalide ou désactivée' });
    }


    const ch = await Character.findById(originCharacter);
    if (!ch || ch.virtualLock) {
      return res.status(400).json({ message: 'Personnage invalide ou désactivé' });
    }

    
    if (String(ch.timeline) !== String(timeline)) {
      return res.status(400).json({ message: 'Le personnage ne correspond pas à la timeline' });
    }

   
    if (typeof req.body.discoveryYear === 'number' && typeof ch.birthYear === 'number') {
      if (req.body.discoveryYear < ch.birthYear) {
        return res.status(400).json({ message: 'Paradoxe : découverte avant la naissance du personnage' });
      }
    }

    const artefact = await Artefact.create(req.body);
    res.status(201).json(artefact);
  } catch (err) {
    next(err);
  }
});

router.get('/', async (req, res, next) => {
  try {
    const filter = { virtualLock: false };
    if (req.query.timelineId) filter.timeline = req.query.timelineId;

    const artefacts = await Artefact.find(filter)
      .sort({ discoveryYear: -1 })
      .populate('timeline')
      .populate('originCharacter');

    res.json(artefacts);
  } catch (err) {
    next(err);
  }
});


router.get('/:id', async (req, res, next) => {
  try {
    const artefact = await Artefact.findById(req.params.id)
      .populate('timeline')
      .populate('originCharacter');

    if (!artefact || artefact.virtualLock) {
      return res.status(404).json({ message: 'Artefact introuvable' });
    }

    res.json(artefact);
  } catch (err) {
    next(err);
  }
});


router.put('/:id', async (req, res, next) => {
  try {
   
    if (req.body.timeline) {
      const tl = await Timeline.findById(req.body.timeline);
      if (!tl || tl.virtualLock) {
        return res.status(400).json({ message: 'Timeline invalide ou désactivée' });
      }
    }

    
    if (req.body.originCharacter) {
      const ch = await Character.findById(req.body.originCharacter);
      if (!ch || ch.virtualLock) {
        return res.status(400).json({ message: 'Personnage invalide ou désactivé' });
      }
    }

    const artefact = await Artefact.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!artefact) {
      return res.status(404).json({ message: 'Artefact introuvable' });
    }

    res.json(artefact);
  } catch (err) {
    next(err);
  }
});

router.delete('/:id', async (req, res, next) => {
  try {
    const artefact = await Artefact.findByIdAndUpdate(
      req.params.id,
      { virtualLock: true },
      { new: true }
    );

    if (!artefact) {
      return res.status(404).json({ message: 'Artefact introuvable' });
    }

    res.json({ message: 'Artefact désactivé' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
