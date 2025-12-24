import React from "react";

const getSingleFood = async (id) => {
  const res = await fetch(
    `https://taxi-kitchen-api.vercel.app/api/v1/foods/${id}`,
    { cache: "no-store" }
  );

  if (!res.ok) return null;

  const data = await res.json();
  return data.details;
};

const FoodPage = async ({ params }) => {
  const { id } = params; // ✅ await লাগবে না

  const food = await getSingleFood(id);

  if (!food) {
    return <h2>Food Not Found</h2>;
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <img
        src={food.foodImg}
        alt={food.title}
        className="w-full h-64 object-cover rounded"
      />

      <h1 className="text-3xl font-bold mt-4">
        {food.title}
      </h1>

      <p className="text-gray-600">
        Category: {food.category}
      </p>

      <p className="text-green-600 text-2xl font-semibold">
        ৳ {food.price}
      </p>
    </div>
  );
};

export default FoodPage;
