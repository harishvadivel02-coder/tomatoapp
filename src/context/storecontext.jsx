import { createContext, useEffect, useState } from "react";
import { food_list } from "../components/assets/frontend_assets/assets";

export const StoreContext = createContext(null);

export const StoreContextProvider = (props) => {
    const [cartItems, setCartItems] = useState({});

    const addToCart = (itemId) => {
        if (!cartItems[itemId]) {
            setCartItems((prev) => ({ ...prev, [itemId]: 1 }));
        } else {
            setCartItems((prev) => ({ ...prev, [itemId]: prev[itemId] + 1 }));
        }
    };

    const removeCart = (itemId) => {
        setCartItems((prev) => ({ ...prev, [itemId]: prev[itemId] - 1 }));
    };

   const gettotalcartAmount =()=>{
    let totalamount =0;
    for(const item in cartItems){
        if(cartItems[item]>0){
        let itemifno =food_list.find((product)=>product._id===item)
        totalamount +=itemifno.price*cartItems[item];
        }}
        return totalamount;
           
   }

    const contextValue = {
        food_list,
        cartItems,
        setCartItems,
        addToCart,
        removeCart,
       gettotalcartAmount,
    };

    return (
        <StoreContext.Provider value={contextValue}>
            {props.children}
        </StoreContext.Provider>
    );
};
