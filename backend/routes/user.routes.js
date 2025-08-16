import express from 'express'
import { getAllCars, getUserData, login, signup } from '../controllers/user.controller.js'
import { protect } from '../middleware/auth.js'

const userRouter = express.Router()

userRouter.post("/signup", signup)
userRouter.post("/login",login)
userRouter.get("/me", protect, getUserData)
userRouter.get("/cars", getAllCars)

export default userRouter;