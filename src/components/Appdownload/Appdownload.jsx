import React from 'react'
import './Appdownload.css'
import { assets } from '../assets/frontend_assets/assets'
function Appdownload() {
  return (
    <div className='appdown'  id='appdown'>
        <p>
            For Better Experience Download <br />Tomato app
        </p>
        <div className="appdown-platform">
            <img src={assets.play_store} alt="" />
            <img src={assets.app_store} alt="" />
        </div>

    </div>
  )
}

export default Appdownload