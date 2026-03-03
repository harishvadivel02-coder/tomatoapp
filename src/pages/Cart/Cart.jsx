import React, { useContext, useState } from 'react'
import './Cart.css'
import {StoreContext} from '../../context/storecontext.jsx'
import { useNavigate } from 'react-router-dom';

function Cart() {


 const {cartItems,food_list,removeCart,gettotalcartAmount}=useContext(StoreContext);

 const navigate = useNavigate();

  return (
    <div className='cart'>
      <div className="cartitems">
        <div className="cartitemstitle">
          <p>Items</p>
          <p>Tittle</p>
          <p>Price</p>
          <p>Qantity</p>
          <p>Total</p>
          <p>Remove</p>
        </div>
        <br />
        <hr />
        {food_list.map((item,index)=>{
            if(cartItems[item._id]>0){
              return(

                <div>
                  <div className="cartitems1">
                    <img src={item.image} alt="" />
                    <p>{item.name}</p>
                    <p>${item.price}</p>
                    <p>{cartItems[item._id]}</p>
                    <p >${item.price*cartItems[item._id]}</p>
                    <p onClick={()=>removeCart(item._id)}className='cross'>X</p>
                  </div>
                  <hr />
                  </div>
              )
              
            }

        })}
      </div>
      <div className='cartbottom'>
        <div className="carttotal">
          <h2>Cart Total</h2>
          <div>
            <div className="carttotaldetails">
              <p>Subtotal</p>
              <p>${gettotalcartAmount()}</p>
            </div>
            <hr />
            <div className="carttotaldetails">
              <p>Delivery Fee</p>
              <p>{gettotalcartAmount()===0?0:2}</p>
            </div>
            <hr />
            <div className="carttotaldetails">
              <p>Total</p>
              <p>${gettotalcartAmount()===0?0:gettotalcartAmount()+2}</p>
            </div>
            <button onClick={()=>navigate('/placeorder')}>PROCEED TO CHECKOUT</button>
          </div>
           </div>
          <div className="cartpromocode">
            <div>
              <p>If you have a promo code,
            Enter it here
              </p>
              <div className="cartpromocodeinput">
                <input type="text"  placeholder='Promo code'/>
                <button>Submit</button>
              </div>
            </div>
          </div>
       
      </div>
    </div>
  )
}

export default Cart