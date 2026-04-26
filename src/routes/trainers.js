const express = require('express');
const router = express.Router();
const Trainer = require('../models/Trainer');
const { protect } = require('../middleware/auth');

router.get('/', protect, async (req, res) => {
  try {
    const trainers = await Trainer.find({ isActive: true });
    res.json(trainers);
  } catch (e) { res.status(500).json({ message: e.message }); }
});

router.get('/:id', protect, async (req, res) => {
  try {
    const trainer = await Trainer.findById(req.params.id);
    if (!trainer) return res.status(404).json({ message: 'Trainer not found' });
    res.json(trainer);
  } catch (e) { res.status(500).json({ message: e.message }); }
});

module.exports = router;
