const Progress = require('../models/Progress');

exports.getProgress = async (req, res) => {
  try {
    const { limit = 30 } = req.query;
    const records = await Progress.find({ user: req.user._id })
      .sort({ date: -1 }).limit(parseInt(limit));
    res.json(records.reverse());
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.addProgress = async (req, res) => {
  try {
    const record = await Progress.create({ ...req.body, user: req.user._id });
    res.status(201).json(record);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateProgress = async (req, res) => {
  try {
    const record = await Progress.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      req.body, { new: true }
    );
    if (!record) return res.status(404).json({ message: 'Record not found' });
    res.json(record);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteProgress = async (req, res) => {
  try {
    await Progress.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    res.json({ message: 'Record deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
