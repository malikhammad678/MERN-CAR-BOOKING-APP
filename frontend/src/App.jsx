import Navbar from "./components/Navbar"
import { Route, Routes, useLocation } from "react-router-dom"
import Home from "./pages/Home"
import CarDetails from "./pages/CarDetails"
import MyBookings from "./pages/MyBookings"
import Cars from "./pages/Cars"
import Footer from "./components/Footer"
import Login from "./components/Login"
import Layout from "./pages/owner/Layout"
import Dashboard from "./pages/owner/Dashboard"
import Addcar from "./pages/owner/Addcar"
import Managecars from "./pages/owner/Managecars"
import Managebookings from "./pages/owner/Managebookings"
import { Toaster } from 'react-hot-toast'
import { useAppContext } from "./context/AppContext"

const App = () => {
  const { showLogin } = useAppContext()
  const isOwnerPath = useLocation().pathname.startsWith("/owner")
  return (
    <> 
    <Toaster />
    { showLogin &&  <Login /> }
      { !isOwnerPath && <Navbar  /> }

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/car-details/:id" element={<CarDetails />} />
        <Route path="/my-bookings" element={<MyBookings />} />
        <Route path="/cars" element={<Cars />} />
        <Route path="/owner" element={<Layout />}>
              <Route index  element={<Dashboard />} />
              <Route path="add-car"  element={<Addcar />} />
              <Route path="manage-cars"  element={<Managecars />} />
              <Route path="manage-bookings"  element={<Managebookings />} />
        </Route>
      </Routes>
       <Footer />
    </>
  )
}

export default App
