import React from 'react'
import './Footer.css'
import { assets } from '../assets/frontend_assets/assets'
function Footer() {
  return (
    <div className='footer' id='footer'>
        <div className="footercontent">
            <div className="footercontent-left">
                <img src={assets.logo} alt="" />
                <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Atque enim magnam facere ducimus, beatae nihil quidem animi similique expedita tempore earum dicta quae nam dolore voluptate mollitia maxime ad nostrum.</p>
                <div className="footersocial">
                    <img src={assets.facebook_icon} alt="" />
                    <img src={assets.twitter_icon} alt="" />
                    <img src={assets.linkedin_icon} alt="" />
                </div>
            </div>
             <div className="footercontent-center">
                <h2>Company</h2>
                <ul>
                    <li>Home</li>
                    <li>About us</li>
                    <li>Delivery</li>
                    <li>Privacy policy</li>
                </ul>
             </div>
            <div className="footercontent-right">
                <h2>GET IN TOUCh</h2>
                <ul>
                    <li>+1-232-3455-6757</li>
                    <li>somthing@gmail.com</li>
                </ul>
            </div>
           
        </div>
        <hr />
        <p>Copyright 2024 @ Tomaci.com - All Right Reserved</p>
    </div>
  )
}

export default Footer