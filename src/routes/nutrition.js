const express = require('express');
const router = express.Router();
const Nutrition = require('../models/Nutrition');
const { protect } = require('../middleware/auth');

router.use(protect);

router.get('/', async (req, res) => {
  try {
    const records = await Nutrition.find({ user: req.user._id }).sort({ date: -1 }).limit(30);
    res.json(records);
  } catch (e) { res.status(500).json({ message: e.message }); }
});

router.post('/', async (req, res) => {
  try {
    const record = await Nutrition.create({ ...req.body, user: req.user._id });
    res.status(201).json(record);
  } catch (e) { res.status(500).json({ message: e.message }); }
});

router.put('/:id', async (req, res) => {
  try {
    const record = await Nutrition.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      req.body, { new: true }
    );
    res.json(record);
  } catch (e) { res.status(500).json({ message: e.message }); }
});

module.exports = router;
