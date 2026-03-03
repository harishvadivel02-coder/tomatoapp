import React from 'react'
import './Exploremenu.css'
import { menu_list } from '../assets/frontend_assets/assets'
function Exploremenu({category,setCategory} ) {
  return (
    <div className='exploremenu' id='exploremenu'>
        <h1>Explore our menu</h1>
       <p className='exploremenu-text'> choose from a diverse menu featuring a delctable array of dishes crafted with the finest ingredients and culinary </p>
       <div className="exploremenu-list">
        {menu_list.map((item,index)=>{
            return (
                <div onClick={()=>setCategory(prev=>prev===item.menu_name?"All":item.menu_name)} key={index} className="exploremenu-list-item">
                        <img className={category===item.menu_name?"active":""} src={item.menu_image} alt="" />
                        <p>{item.menu_name}</p>
                </div>
            )
        })}
       </div>
       <hr />
    </div>
  )
}

export default Exploremenu