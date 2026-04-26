const express = require('express');
const router = express.Router();
const { getBookings, createBooking, updateBooking, cancelBooking } = require('../controllers/bookingController');
const { protect } = require('../middleware/auth');

router.use(protect);
router.route('/').get(getBookings).post(createBooking);
router.route('/:id').put(updateBooking);
router.patch('/:id/cancel', cancelBooking);

module.exports = router;
