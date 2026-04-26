const express = require('express');
const router = express.Router();
const { getWorkouts, createWorkout, getWorkout, updateWorkout, deleteWorkout, completeWorkout } = require('../controllers/workoutController');
const { protect } = require('../middleware/auth');

router.use(protect);
router.route('/').get(getWorkouts).post(createWorkout);
router.route('/:id').get(getWorkout).put(updateWorkout).delete(deleteWorkout);
router.patch('/:id/complete', completeWorkout);

module.exports = router;
