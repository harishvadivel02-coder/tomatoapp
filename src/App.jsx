import React, { useState } from 'react'
import {Routes,Route} from 'react-router-dom'
import Home from './pages/Home/Home'
import Cart from './pages/Cart/Cart'
import Placeorder from './pages/Placeorder/Placeorder'
import Navbar from './components/Navbar/Navbar'
import Footer from './components/Footer/Footer'
import Loginpopup from './components/Loginpopup/Loginpopup'

function App() {


    const [showLogin,setshowLogin]=useState(false)

  return (
    <div>
      {showLogin?<Loginpopup setshowLogin={setshowLogin}/>:<></>}
      <Navbar setshowLogin={setshowLogin} />
      <Routes>
        <Route path='/' element={<Home/>} ></Route>
        <Route path='/cart' element={<Cart/>}/>
        <Route path='/placeorder' element={<Placeorder/>}/>
      </Routes>
      <Footer/>
    </div>
  )
}

export default App;