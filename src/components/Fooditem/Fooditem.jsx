import React, { useContext, useState } from 'react'
import './Fooditem.css'
import { assets } from '../assets/frontend_assets/assets'
import { StoreContext } from '../../context/storecontext.jsx'

function Fooditem({id,name,price,description,image}) {

        const {cartItems,addToCart,removeCart}=useContext(StoreContext);
  return (
    <div className='fooditem'>
        <div className="fooditemcontainer">
            <img  className='fooditemimg' src={image} alt="" />
            {!cartItems[id]
            ? <img onClick={()=>addToCart(id)} className='add' src={assets.add_icon_white} />
                :<div className='fooditemcounter'>
                    <img onClick={()=>removeCart(id)} src={assets.remove_icon_red} alt="" />
                    <p>{cartItems[id]}</p>
                    <img  onClick={()=>addToCart(id)} src={assets.add_icon_green} alt="" />
                </div>

            }
        </div>
        <div className="fooditeminfo">
            <div className='fooditemnamerating'>
                <p>{name}</p>
                <img src={assets.rating_starts} alt="" />
            </div>
            <p className="fooditemdesc">{description}</p>
            <p className="fooditemprice">&{price}</p>
        </div>
    </div>
  )
}

export default Fooditem