import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { assets, dummyCarData } from '../assets/assets';
import Loader from '../components/Loader';
import { useAppContext } from '../context/AppContext';
import toast from 'react-hot-toast';

const CarDetails = () => {

  const { cars,axios, pickupDate, returnDate, setReturnDate, setPickupDate } = useAppContext()
  const [car,setCar] = useState(null)
  const navigate = useNavigate();
  const { id } = useParams()


  useEffect(() => {
   const filteredCar = cars.find(car => car._id === id)
   setCar(filteredCar)
  },[cars, id])


  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post("/api/bookings/create",{ car:id, pickupDate,returnDate })
      if(data.success){
        toast.success(data.message)
        navigate("/my-bookings")
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message)
    }
  }

  return car ? (
    <div className='px-6 md:px-16 lg:px-24 xl:px-32 mt-16 pb-30'>
         <button onClick={() => navigate(-1)} className='flex items-center gap-2 mb-6 text-gray-500 cursor-pointer'>
          <img src={assets.arrow_icon} className='rotate-180 opacity-65' alt="" />
          Back to all cars
         </button> 

        <div className='grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12  '>
              <div className='lg:col-span-2'>
                   <img src={car.image} className='w-full h-auto md:max-h-100 object-cover rounded-xl mb-6 shadow-md' alt="" />
                   <div className='space-y-6 '>
                         <div>
                          <h1 className='text-3xl font-bold uppercase'>{car.brand} {car.model}</h1>
                          <p>{car.category} • {car.year}</p>
                         </div>
                         <hr className='border border-borderColor my-6' />
                         <div className='grid grid-cols-2 sm:grid-cols-4 gap-4'>
                             {[
    { icon: assets.users_icon, text: `${car.seating_capacity} Seats` },
    { icon: assets.fuel_icon, text: car.fuel_type },
    { icon: assets.carIcon, text: car.transmission },
    { icon: assets.location_icon, text: car.location },
].map((item, index) => (
    <div key={index} className='flex flex-col items-center bg-light p-4 rounded-lg'>
        <img src={item.icon} className='h-5 mb-2' alt="" />
        {item.text}
    </div>
))}
                         </div>
                         <div>
                          <h1 className='text-xl font-medium mb-3'>Description</h1>
                          <p className='text-gray-500'>{car.description}</p>
                         </div>
                         <div>
                          <h1 className='text-xl font-medium mb-3'>Features</h1>
                          <ul className='grid grid-cols-1 sm:grid-cols-2 gap-2'>
                                {
                                  ["360 Camera", "Bluetooth","GPS","Heated Seats", "Rear View Mirror"].map((item) => (
                                    <li key={item} className='flex items-center text-gray-500'>
                                      <img src={assets.check_icon} className='h-4 mr-2' alt="" />
                                      {item}
                                    </li>
                                  ))
                                }
                          </ul>
                         </div>
                   </div>
              </div>
              <form onSubmit={handleSubmit} className='shadow-lg h-max sticky top-18 rounded-xl p-6 space-y-6 text-gray-500'>
                  <p className='flex items-center justify-between text-2xl text-gray-800 font-semibold'>${car.pricePerDay}<span className='text-base text-gray-400 font-normal'> per day</span></p> 
                  <hr className=' border-borderColor my-6' />
                  <div className='flex flex-col gap-2'>
                    <label htmlFor="pickup-date">Pick-up Date</label>
                    <input value={pickupDate} onChange={(e) => setPickupDate(e.target.value)} type="date" id='pickup-date' min={new Date().toISOString().split('T')[0]} className='border border-borderColor px-3 py-2 rounded-lg w-full outline-0' required />
                  </div>
                  <div className='flex flex-col gap-2'>
                    <label htmlFor="return-date">Return Date</label>
                    <input value={returnDate} onChange={(e) => setReturnDate(e.target.value)} type="date" id='return-date'  className='border border-borderColor px-3 py-2 rounded-lg w-full outline-0' required />
                  </div>
                  <button className='w-full bg-primary hover:bg-primary-dull transition-all py-3 font-medium text-white rounded-xl cursor-pointer'>Book Now</button>
                  <p className='text-center text-sm'>No credit card required to reserve</p>
              </form>
        </div>

    </div>
  ) : (
    <div>
      <Loader />
    </div>
  )
}

export default CarDetails
