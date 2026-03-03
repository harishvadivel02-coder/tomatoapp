import React, { useContext } from 'react'
import './Placeorder.css'
import { StoreContext } from '../../context/storecontext'

function Placeorder() {

  const {gettotalcartAmount}=useContext(StoreContext)
  return (
   
    <form className='placeorder' action="">
      <div className="placeorderleft">
        <p className='titile'>Delivery information</p>
        <div className="multifields">
          <input type="text" placeholder='Firstname'/>
          <input type="text" placeholder='Lastname' />
          
        </div>
        <input type="email" placeholder='Email address' /><input type="text" placeholder='street'/>
     
      <div className="multifields">
        <input type="text " placeholder='City' />
        <input type="text " placeholder='State' />
      </div>
      <div className="multifields">
        <input type="text " placeholder='pin code' />
        <input type="text " placeholder='Country' />
      </div>
       </div>
      <div className="placeorderright">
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
            <button onClick={()=>navigate('/placeorder')}>Proceed to payment</button>
          </div>
           </div>
      </div>

    </form>
  )
}

export default Placeorder