import jwt from 'jsonwebtoken'

export const generateToken = async (userId) => {
    try {
       const payload = userId
        return jwt.sign(payload, process.env.JWT_SECRET)
    } catch (error) {
        console.error(error)
    }
}