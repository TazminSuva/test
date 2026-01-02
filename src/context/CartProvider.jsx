"use client";
import React, { createContext, useContext, useState } from "react";

const CartContext = createContext(null);

// Custom hook
export const useCart = () => useContext(CartContext);

const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  // Add to cart
  const addToCart = (item) => {
    setCart((prev) => [...prev, item]); // প্রতিটি ক্লিক নতুন item add করবে
  };

  return (
    <CartContext.Provider value={{ cart, addToCart }}>
      {children}
    </CartContext.Provider>
  );
};

export default CartProvider;
