const express = require('express');
const router = express.Router();
const Character = require('../models/Character');
const Timeline = require('../models/Timeline');


router.post('/', async (req, res, next) => {
  try {
    const { timeline } = req.body;

 
    const tl = await Timeline.findById(timeline);
    if (!tl || tl.virtualLock) {
      return res.status(400).json({ message: 'Timeline invalide ou désactivée' });
    }

    const character = await Character.create(req.body);
    res.status(201).json(character);
  } catch (err) {
    next(err);
  }
});


router.get('/', async (req, res, next) => {
  try {
    const filter = { virtualLock: false };

    if (req.query.timelineId) {
      filter.timeline = req.query.timelineId;
    }

    const characters = await Character.find(filter).populate('timeline');
    res.json(characters);
  } catch (err) {
    next(err);
  }
});


router.get('/:id', async (req, res, next) => {
  try {
    const character = await Character.findById(req.params.id).populate('timeline');

    if (!character || character.virtualLock) {
      return res.status(404).json({ message: 'Personnage introuvable' });
    }

    res.json(character);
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

    const character = await Character.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate('timeline');

    if (!character) {
      return res.status(404).json({ message: 'Personnage introuvable' });
    }

    res.json(character);
  } catch (err) {
    next(err);
  }
});


router.delete('/:id', async (req, res, next) => {
  try {
    const character = await Character.findByIdAndUpdate(
      req.params.id,
      { virtualLock: true },
      { new: true }
    );

    if (!character) {
      return res.status(404).json({ message: 'Personnage introuvable' });
    }

    res.json({ message: 'Personnage désactivé' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
