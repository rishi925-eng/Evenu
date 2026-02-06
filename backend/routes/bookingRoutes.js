const express = require('express');
const router = express.Router();
const bookingController = require('../controllers/bookingController');
const { authMiddleware } = require('../middleware/authMiddleware');
const riskCheck = require('../middleware/riskCheck');

router.post('/', authMiddleware, bookingController.createBooking);
router.get('/user', authMiddleware, bookingController.getUserBookings);
router.get('/host', authMiddleware, bookingController.getHostBookings);
router.put('/:id/status', authMiddleware, bookingController.updateBookingStatus);
router.put('/:id/cancel', authMiddleware, bookingController.cancelBooking);

module.exports = router;
