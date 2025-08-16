import express from 'express'
import 'dotenv/config'
import cors from 'cors'
import { connectDB } from './config/db.js'
import userRouter from './routes/user.routes.js'
import ownerRouter from './routes/owner.route.js'
import bookingRouter from './routes/booking.route.js'

const app = express()


app.use(cors())
app.use(express.json())

app.use("/api/user",userRouter);  
app.use("/api/owner",ownerRouter)
app.use("/api/bookings", bookingRouter)      

const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
    connectDB()
    console.log('Server is running on ' + PORT)
})