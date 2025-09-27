import React from 'react'
import Navbar from './assets/Component/Navbar'
import { Route, Routes, useLocation } from 'react-router-dom'
import Home from './assets/Pages/Home';
import Footer from './assets/Component/Footer';
import AllRooms from './assets/Pages/Allrooms';
import RoomDetails from './assets/Pages/RoomDetails';
import MyBooking from './assets/Pages/MyBooking';
import HotelReg from './assets/Component/HotelReg';
import Layout from './assets/Pages/hotelOwner/Layout';
import Dashboard from './assets/Pages/hotelOwner/Dashboard';
import AddRoom from './assets/Pages/hotelOwner/AddRoom';
import ListRoom from './assets/Pages/hotelOwner/ListRoom';

const App = () => {

  const isOwnerPath = useLocation().pathname.includes("owner");


  return (
    <div>
      {!isOwnerPath && <Navbar/>}
      {false && <HotelReg/>}
      <div className='min-h-[130vh]'>
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/rooms' element={<AllRooms/>}/>
          <Route path='/rooms/:id' element={<RoomDetails/>}/>
          <Route path='/my-bookings' element={<MyBooking/>}/>
          <Route path='/owner' element={<Layout/>}>
              <Route index element={<Dashboard/>}/>
              <Route path='add-room' element={<AddRoom/>}/>
              <Route path='list-room' element={<ListRoom/>}/>
          </Route>
        </Routes>
      </div>
      <Footer/>
    </div>
  )
}

export default App