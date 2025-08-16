import express from 'express'
import { changeBookingStatus, checkAvailabilityOfCar, createBooking, getOwnerBookings, getUsersBookings } from '../controllers/booking.controller.js'
import { protect } from '../middleware/auth.js'

const bookingRouter = express.Router()

bookingRouter.post('/check-availability', checkAvailabilityOfCar)
bookingRouter.post('/create', protect, createBooking)
bookingRouter.get('/user',protect, getUsersBookings)
bookingRouter.get('/owner', protect, getOwnerBookings)
bookingRouter.post('/change-status',protect, changeBookingStatus)

export default bookingRouter