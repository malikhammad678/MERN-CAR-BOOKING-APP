import React, { useState } from 'react'
import Title from '../../components/owner/Title'
import { assets } from '../../assets/assets'
import { useAppContext } from '../../context/AppContext'
import toast from 'react-hot-toast'

const Addcar = () => {

  const { axios, currency } = useAppContext()

  const [image,setImage] = useState(null)
  const [car,setCar] = useState({
    brand:'',
    model:'',
    year:0,
    pricePerDay:0,
    category:'',
    transmission:'',
    fuel_type:'',
    seating_capacity:0,
    location:'',
    description:''
  })


  const [isLoading,setIsLoading] = useState(false)
  const handleSubmit = async (e) => {
     e.preventDefault();
    if(isLoading) return null
    setIsLoading(true)
    try {
      const formData = new FormData()
      formData.append('image', image)
      formData.append('carData', JSON.stringify(car))
      const { data }  =  await axios.post('/api/owner/add-car', formData)
      if(data.success){
        toast.success(data.message)
        setImage(null)
        setCar({
          brand:'',
          model:'',
    year:0,
    pricePerDay:0,
    category:'',
    transmission:'',
    fuel_type:'',
    seating_capacity:0,
    location:'',
    description:''
        })
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className='px-4 py-10 md:px-10 flex-1'>
        <Title title={"Add New Car"} subtitle={"Fill in details to list a new car for booking, including pricing, availability, and car specifications."} />
        <form onSubmit={handleSubmit} className='flex flex-col gap-5 text-gray-500 text-sm mt-6 max-w-xl'>

          <div className='flex items-center gap-2 w-full'>
            <label htmlFor="car-image">
              <img src={image ? URL.createObjectURL(image) : assets.upload_icon} alt="" className='h-14 rounded cursor-pointer' />
              <input type="file" id='car-image' accept='image/*' onChange={(e) => setImage(e.target.files[0])} className='hidden' />
            </label>
            <p className='text-sm text-gray-500'>Upload a picture of car</p>
          </div>

          <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
            <div className='flex flex-col w-full'>
              <label>Brand</label>
              <input type="text" placeholder='e.g. BMW, Mercedes, Audi...' required className='px-3 py-2 mt-1 border border-borderColor rounded-md outline-0' value={car.brand} onChange={(event) => setCar({...car,brand: event.target.value})} />
            </div>
            <div className='flex flex-col w-full'>
              <label>Model</label>
              <input type="text" placeholder='e.g. XS, E-Class, M4...' required className='px-3 py-2 mt-1 border border-borderColor rounded-md outline-0' value={car.model} onChange={(event) => setCar({...car, model: event.target.value})} />
            </div>
          </div>

          <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3'>
            <div className='flex flex-col w-full'>
              <label>Year</label>
              <input type="number" placeholder='2025' required className='px-3 py-2 mt-1 border border-borderColor rounded-md outline-0' value={car.year} onChange={(event) => setCar({...car, year: event.target.value})} />
            </div>
            <div className='flex flex-col w-full'>
              <label>Daily Price ($)</label>
              <input type="number" placeholder='2025' required className='px-3 py-2 mt-1 border border-borderColor rounded-md outline-0' value={car.pricePerDay} onChange={(event) => setCar({...car,  pricePerDay :event.target.value})} />
            </div>
            <div className='flex flex-col w-full'>
              <label>Category</label>
             <select onChange={e => setCar({...car, category: e.target.value})} value={car.category} className='px-3 py-2 mt-1 border border-borderColor rounded-md outline-none'>
              <option value="">Select a category</option>
              <option value="Sedan">Sedan</option>
              <option value="SUV">SUV</option>
              <option value="Van">Van</option>
             </select>
            </div>
          </div>


          <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3'>
            <div className='flex flex-col w-full'>
            <label>Transmission</label>
             <select onChange={e => setCar({...car, transmission: e.target.value})} value={car.transmission} className='px-3 py-2 mt-1 border border-borderColor rounded-md outline-none'>
              <option value="">Select a transmission</option>
              <option value="Automatic">Automatic</option>
              <option value="Manual">Manual</option>
              <option value="Semi-Automatic">Semi-Automatic</option>
             </select>
             </div>
             <div className='flex flex-col w-full'>
            <label>Fuel Type</label>
             <select onChange={e => setCar({...car, fuel_type: e.target.value})} value={car.fuel_type} className='px-3 py-2 mt-1 border border-borderColor rounded-md outline-none'>
              <option value="">Select a fuel type</option>
              <option value="Gas">Gas</option>
              <option value="Diesel">Diesel</option>
              <option value="Petrol">Petrol</option>
              <option value="Electric">Electric</option>
              <option value="Hybrid">Hybrid</option>
             </select>
             </div>
             <div className='flex flex-col w-full'>
              <label>Seating Capacity</label>
              <input type="number" placeholder='2025' required className='px-3 py-2 mt-1 border border-borderColor rounded-md outline-0' value={car.seating_capacity} onChange={(event) => setCar({...car, seating_capacity: event.target.value})} />
            </div>
          </div>
          <div className='w-full flex flex-col'>
            <label>Location</label>
            <select onChange={e => setCar({ ...car, location: e.target.value })} value={car.location} className='px-3 py-2 mt-1 border border-borderColor rounded-md outline-none'>
              <option value="">Select a location</option>
              <option value="New York">New York</option>
              <option value="Chicago">Chicago</option>
              <option value="Houston">Houston</option>
              <option value="Los Angeles">Los Angeles</option>
            </select>
          </div>

        <div className='flex flex-col w-full'>
              <label>Description</label>
              <textarea  placeholder='Write here...' required className='px-3 py-2 mt-1 border h-30 border-borderColor rounded-md outline-0' value={car.description} onChange={(event) => setCar({...car,  description :event.target.value})} ></textarea>
            </div>
             <button type='submit' className='flex items-center gap-2 px-4 py-2.5 mt-4 bg-primary text-white rounded-md font-medium justify-center cursor-pointer'>
              <img src={assets.tick_icon} alt="" />
              { isLoading ? 'Listing...' : 'List Your Car' }
             </button>
        </form>
    </div>
  )
}

export default Addcar
