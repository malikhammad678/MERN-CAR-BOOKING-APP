import imagekit from "../config/imagekit.js"
import Booking from "../models/booking.model.js"
import Car from "../models/car.model.js"
import User from "../models/user.model.js"
import fs from 'fs'


export const changeRoleToOwner = async (req,res) => {
    try {
        const { _id } = req.user
       const user =  await User.findByIdAndUpdate(_id, { role: "owner" })
       if(!user) {
        return res.json({ success:false, message:"Un-authorized" })
       }
        res.json({ success:true, messsage:"Now you can list cars" })
    } catch (error) {
     console.log(error.message)   
     res.json({ success:true, message:error.message })
    }
}

export const addCar = async (req,res) => {
    try {
        const { _id } = req.user
        let car = JSON.parse(req.body.carData);
        const imageFile = req.file;

        const fileBuffer = fs.readFileSync(imageFile.path)
        const response = await imagekit.upload({
            file:fileBuffer,
            fileName:imageFile.originalname,
            folder:'/cars'
        })

        const optimizedImageUrl = imagekit.url({
            path:response.filePath,
            transformation:[
                {width:'1280'},
                {quality:'auto'},
                {format:'webp'}
            ]
        })

        const image = optimizedImageUrl;
        await Car.create({
         ...car,
        owner:_id,
        image
      })

      res.json({
        success:true,
        message:"Car Added!"
      })
    } catch (error) {
    console.log(error.message)   
     res.json({ success:false, messsage:error.message })
    }
}


export const getOwnerCars = async (req,res) => {
    try {
          const { _id } = req.user;
          const cars = await Car.find({ owner: _id });
          res.json({ success: true, cars });
    } catch (error) {
    console.log(error.message)   
     res.json({ success:false, messsage:error.message })
    }
}

export const toggleCarAvail = async (req,res) => {
    try {
        const { _id } = req.user;
        const { carId } = req.body;
        const car = await Car.findById(carId);
        if (!car) {
            return res.json({ success: false, message: "Car not found" });
        }
        if(car.owner.toString() !== _id.toString()){
            return res.json({ success: false, message: "You are not the owner of this car"})
        }
        car.isAvaliable = !car.isAvaliable;
        await car.save();
        res.json({ success:true, message:"Status updated!" })
    } catch (error) {
    console.log(error.message)   
     res.json({ success:false, messsage:error.message })
    }
}

export const deleteCar = async (req, res) => {
    try {
        const { _id } = req.user;
        const { carId } = req.body;
        
        const car = await Car.findById(carId);
         
        if(car.owner.toString() !== _id.toString()){
            return res.json({ success: false, message: "You are not the owner of this car"})
        }

        car.owner = null;
        car.isAvaliable = false;
        await car.save()
      
        res.json({ success:true, message: "Car deleted!" });
        
    } catch (error) {
        console.error(error.message);
        res.json({ success:false, message: error.message });
    }
}


export const getDashboardData = async (req,res) => {
    try {
        const { _id, role } = req.user
        if(role !== 'owner'){
            return res.json({ success: false, message: "You are not an owner" })
        }
        const cars = await Car.find({ owner: _id })
        const bookings = await Booking.find({ owner:_id }).populate('car').sort({createdAt : -1})
        const pendingBookings = await Booking.find({ owner:_id, status:'pending' })
        const completedBookings = await Booking.find({ owner:_id, status:'confirmed' })
        const monthlyRevenue = bookings.slice().filter(booking => booking.status === 'confirmed').reduce((acc,booking) => acc + booking.price, 0 )
        const dashboardData = {
            totalCars: cars.length,
            totalBookings: bookings.length,
            pendingBookings: pendingBookings.length,
            completedBookings: completedBookings.length,
            recentBookings: bookings.slice(0,3),
            monthlyRevenue
        }
        res.json({ success:true, dashboardData })
    } catch (error) {
        console.error(error.message);
        res.json({ success:false, message: error.message });
    }
}

export const updateUserImage = async (req,res) => {
    try {
        const { _id } = req.user
        const imageFile = req.file;

        const fileBuffer = fs.readFileSync(imageFile.path)
        const response = await imagekit.upload({
            file:fileBuffer,
            fileName:imageFile.originalname,
            folder:'/users'
        })

        const optimizedImageUrl = imagekit.url({
            path:response.filePath,
            transformation:[
                {width:'400'},
                {quality:'auto'},
                {format:'webp'}
            ]
        })

        const image = optimizedImageUrl;
        await User.findByIdAndUpdate(_id, { image })
        res.json({
            success:true,
            message: 'Image updated successfully',
        })
    } catch (error) {
        console.error(error.message);
        res.json({ success:false, message: error.message });
    }
}