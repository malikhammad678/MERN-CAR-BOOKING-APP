import { createContext, useContext, useEffect, useState } from "react";
import axios from 'axios'
import { toast } from 'react-hot-toast'
import { data, useNavigate } from "react-router-dom";

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL

export const AppContext = createContext()

export const AppProvider = ({ children }) => {

    const navigate = useNavigate();
    const currency = '$'

    const [token,setToken] = useState(null)
    const [user,setUser] = useState(null)
    const [isOwner,setisOwner] = useState(false)
    const [showLogin, setShowLogin] = useState(false)
    const [pickupDate, setPickupDate] = useState('')
    const [returnDate, setReturnDate] = useState('')
    const [cars,setCars] = useState([])


    // function to check if user logged in

    const fetchUser = async () => {
      try {
        const { data } = await axios.get('/api/user/me')
        if(data.success){
          setUser(data.user)
          setisOwner(data.user.owner === 'owner')
        } else {
          navigate("/")
        }
      } catch (error) {
        toast.error(error.message)
      }
    }

  

    const fetchCars = async () => {
      try {
        const { data } = await axios.get("/api/user/cars")
        if(data.success){
          setCars(data.cars)
        }else {
          toast.error(data.message)
        }
      } catch (error) {
        toast.error(error.message)
      }
    }

    const logout = () => {
      try {
        localStorage.removeItem('token')
        setToken(null)
        setUser(null)
        setisOwner(false)
        axios.defaults.headers.common['Authorization'] = ''
        toast.success("You've been logged out")
      } catch (error) {
        toast.error(error.message)
      }
    }


     useEffect(() => {
      const token = localStorage.getItem('token')
      if(token){
        setToken(token)
      }
      fetchCars()
    },[])

    useEffect(() => {
       if(token){
        axios.defaults.headers.common['Authorization'] = `${token}` 
        fetchUser()
       }
    },[token])



    const value = {
        navigate,
        currency,
        axios,
        user,
        setUser,
        token,
        setToken,
        isOwner, setisOwner,
        fetchUser,
        showLogin,
        setShowLogin,
        logout,
        fetchCars,
        cars,
        setCars,
        pickupDate,
        setPickupDate,
        returnDate,
        setReturnDate
    }

    return <AppContext.Provider value={value}>
        {children}
    </AppContext.Provider>
}

export const useAppContext = () => {
    return useContext(AppContext)
}