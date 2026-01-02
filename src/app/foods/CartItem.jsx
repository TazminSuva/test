"use client";
import React from "react";
import { useCart } from "@/context/CartProvider";

const CartItem = () => {
  const { cart } = useCart(); // useCart hook ব্যবহার করলেই context access হবে

  return (
    <div className="p-4 bg-gray-100 rounded-lg">
      <h2 className="text-lg font-semibold">Cart Items</h2>
      <p>{cart.length} Item{cart.length !== 1 ? "s" : ""} Added</p>
      
    </div>
  );
};

export default CartItem;
