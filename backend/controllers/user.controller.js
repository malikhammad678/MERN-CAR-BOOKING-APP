import { generateToken } from "../generateToken/generateToken.js"
import Car from "../models/car.model.js"
import User from "../models/user.model.js"
import bcrypt from 'bcrypt'


export const signup = async (req,res) => {
    const { name, email, password } = req.body
    try {
      if(!name || !email || !password) {
        return res.json({success:false, message:"Please fill in all fields"})
      }
      const existingUser = await User.findOne({ email })
      if(existingUser) {
        return res.json({success:false, message:"Email already in use"})
      }
      if(password.length < 8){
        return res.json({success:false, message:"Password must be at least 8 characters long"})
      }

      const hashedPassword = await bcrypt.hash(password,10)
      const user = await User.create({ name, email, password: hashedPassword })

      const token = await generateToken(user._id.toString())
      res.json({success:true , token})
    } catch (error) {
        return res.json({success:false, message:"Internal Server Error"})
    }
}


export const login = async (req,res) => {
    try {
        const { email,password } = req.body
        if(!email || !password){
            return res.json({success:false, message:"Please fill in all fields"})
        }
        const user = await User.findOne({ email })
        if(!user) {
            return res.json({success:false, message:"User not found"})
        }
        const isMatch = await bcrypt.compare(password, user.password)
        if(!isMatch) {
            return res.json({success:false, message:"Invalid password"})
        }
        const token = await generateToken(user._id.toString())
        res.json({ success:true, token })
    } catch (error) {
        console.log(error)
        return res.json({success:false, message:"Internal Server Error"})
    }
}

export const getUserData = async (req,res) => {
    try {
        const  { user }  = req;
        res.json({ success:true , user })
    } catch (error) {
         console.log(error)
        return res.json({success:false, message:"Internal Server Error"})
    }
}

export const getAllCars = async (req, res) => {
  try {
    const cars = await Car.find({ isAvaliable: true });
    if (cars.length === 0) {
      return res.json({ success: true, cars: [], message: "No available cars." });
    }
    res.json({ success: true, cars });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};
