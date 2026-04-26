const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Workout = require('../models/Workout');
const Booking = require('../models/Booking');
const { protect } = require('../middleware/auth');
const { adminOnly } = require('../middleware/admin');

router.use(protect, adminOnly);

router.get('/stats', async (req, res) => {
  try {
    const [totalUsers, totalWorkouts, totalBookings, premiumUsers] = await Promise.all([
      User.countDocuments(),
      Workout.countDocuments(),
      Booking.countDocuments(),
      User.countDocuments({ 'subscription.plan': { $in: ['basic', 'premium'] } })
    ]);
    const recentUsers = await User.find().sort({ createdAt: -1 }).limit(5).select('name email createdAt subscription');
    const recentBookings = await Booking.find().sort({ createdAt: -1 }).limit(5).populate('user', 'name').populate('trainer', 'name');
    res.json({ totalUsers, totalWorkouts, totalBookings, premiumUsers, recentUsers, recentBookings });
  } catch (e) { res.status(500).json({ message: e.message }); }
});

router.get('/users', async (req, res) => {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    res.json(users);
  } catch (e) { res.status(500).json({ message: e.message }); }
});

module.exports = router;
