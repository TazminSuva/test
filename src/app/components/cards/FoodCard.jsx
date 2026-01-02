"use client";

import React from "react";
import { useCart } from "../../../context/CartProvider"; // Ensure path ঠিক আছে
import Link from "next/link";

const FoodCard = ({ food }) => {
  const { addToCart } = useCart();

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden max-w-sm">
      {/* Image */}
      <div className="w-full h-48 overflow-hidden">
        <img
          src={food.foodImg}
          alt={food.title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Info */}
      <div className="p-4 space-y-2">
        <h3 className="text-xl font-semibold">{food.title}</h3>
        <p className="text-gray-600">Category: {food.category}</p>
        <p className="text-green-600 font-bold text-lg">৳ {food.price}</p>
      </div>

      {/* Buttons */}
      <div className="p-4 flex gap-2">
        {food.video && (
          <a
            href={food.video}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 bg-red-600 text-white py-2 rounded-lg text-center hover:bg-red-700"
          >
            Watch Video
          </a>
        )}

        <button
          onClick={() => addToCart(food)}
          className="flex-1 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700"
        >
          Add to Cart
        </button>

         <Link href={`/foods/${food.id}`} className="flex-1 bg-blue-600 text-white py-2 rounded-lg text-center hover:bg-blue-700">
          View Details
        </Link>
      </div>
    </div>
  );
};

export default FoodCard;
