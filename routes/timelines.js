const express = require('express');
const router = express.Router();
const Timeline = require('../models/Timeline');

router.post('/', async (req, res, next) => {
  try {
    const timeline = await Timeline.create(req.body);
    res.status(201).json(timeline);
  } catch (err) {
    next(err);
  }
});

router.get('/', async (req, res, next) => {
  try {
    const timelines = await Timeline.find({ virtualLock: false });
    res.json(timelines);
  } catch (err) {
    next(err);
  }
});


router.get('/:id', async (req, res, next) => {
  try {
    const timeline = await Timeline.findById(req.params.id);

    if (!timeline || timeline.virtualLock) {
      return res.status(404).json({ message: 'Timeline introuvable' });
    }

    res.json(timeline);
  } catch (err) {
    next(err);
  }
});


router.put('/:id', async (req, res, next) => {
  try {
    const timeline = await Timeline.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!timeline) {
      return res.status(404).json({ message: 'Timeline introuvable' });
    }

    res.json(timeline);
  } catch (err) {
    next(err);
  }
});


router.delete('/:id', async (req, res, next) => {
  try {
    const timeline = await Timeline.findByIdAndUpdate(
      req.params.id,
      { virtualLock: true },
      { new: true }
    );

    if (!timeline) {
      return res.status(404).json({ message: 'Timeline introuvable' });
    }

    res.json({ message: 'Timeline désactivée' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
