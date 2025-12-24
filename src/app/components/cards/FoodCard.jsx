"use client";
import CartItem from "@/app/foods/CartItem";
import Image from "next/image";
import Link from "next/link";
//import { CartItem } from "@/app/foods/CartItem";

const FoodCard = ({ food }) => {
  const { addToCart } = useCart();

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden flex flex-col">
      <div className="relative w-full h-[180px]">
        <Image
          src={food.image || "/placeholder-food.jpg"}
          alt={food.title}
          fill
          className="object-cover"
        />
      </div>

      <div className="p-4 flex flex-col flex-1 space-y-2">
        <h3 className="font-bold">{food.title}</h3>
        <p>৳ {food.price}</p>

        <div className="mt-auto flex gap-2">
          {/* ✅ Add to Cart */}
          <button
            onClick={() => CartItem(food)}
            className="flex-1 bg-yellow-500 hover:bg-yellow-600 text-white py-2 rounded-lg"
          >
            Add to Cart
          </button>

          {/* ✅ View Details */}
          <Link
            href={`/foods/${food._id || food.id}`}
            className="flex-1 border border-gray-300 hover:bg-gray-100 text-center py-2 rounded-lg"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default FoodCard;
