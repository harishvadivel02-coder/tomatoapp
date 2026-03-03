import React, { useState } from 'react'
import './Loginpopup.css'
import { assets } from '../assets/frontend_assets/assets'
function Loginpopup({ setshowLogin }) {
  const [currstate, setcurrstate] = useState("sign up")

  return (
    <div className='login'>
      <form action="" className="logincontainer">
        <div className="logintitle">
          <h2>{currstate}</h2>
          <img onClick={() => setshowLogin(false)} src={assets.cross_icon} alt="" />
        </div>
        <div className="logininputs">
          <input type="text" placeholder='Your name' required />
          <input type="email" placeholder='Your email' required />
          <input type="password" placeholder='Password' required />

        </div>
        <button>{currstate === "sign up" ? "Create account" : "login"}</button>
        <div className='loginpopcontainer'>
          <input type="checkbox" required />
          <p>By continuing ,i agree to the terms of use & Privacy policy</p>

        </div>
        {currstate === "login" ? (
          <>
            <p>Create a new account?</p>
            <span onClick={() => setcurrstate("sign up")}>Click here</span>
          </>
        ) : (
          <>
            <p>Already have an account?</p>
            <span onClick={() => setcurrstate("login")}>Login here</span>
          </>
        )}

      </form>
    </div>
  )
}

export default Loginpopup