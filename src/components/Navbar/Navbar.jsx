import React, { use, useContext, useState } from 'react'
import {assets} from '../assets/frontend_assets/assets'
import {Link} from 'react-router-dom'

import './Navbar.css'
import { StoreContext } from '../../context/storecontext'

function Navbar({setshowLogin}) {


    const {gettotalcartAmount}=useContext(StoreContext)

    const[menu,setMenu]=useState("home");

  return (
        <div className='navbar'> 
       <Link to='/'> <img src={assets.logo} alt="" className="logo" /></Link>
        <ul className="navbarmenu">
           <Link to='/' onClick={()=>setMenu("home")}className={menu==="home"?"active":""}>Home</Link>
           <a href='#exploremenu' onClick={()=>setMenu("menu")} className={menu==="menu"?"active":""}>Menu</a>
           <a href='#appdown' onClick={()=>setMenu("mobile-app")} className={menu==="mobile-app"?"active":""}>Mobile-app</a>
           <a href='#footer' onClick={()=>setMenu("contact us")} className={menu==="contact us"?"active":""}>Contact us</a>
        </ul>
        <div className="navbar-right">
            <img src={assets.search_icon} alt="" />
            <div className="navbar-search-icon"></div>
             <Link to='/cart'><img src={assets.basket_icon} alt="" /></Link>
             <div className={gettotalcartAmount()===0?"":"dot"}></div>
        </div>
            <button onClick={()=>setshowLogin(true)}>sign up</button>
        </div>
  )
}

export default Navbar