import mongoose from "mongoose"

export const connectDB = async () => {
    try {
        await mongoose.connect(process.env.DB_URL);
        console.log('DB connected')
    } catch (error) {
        console.error('Error in connecting DB ' + error)
    }
}