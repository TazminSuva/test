import FoodCard from "../components/cards/FoodCard";
import CartItem from "./CartItem";
import InputSearch from "../components/InputSearch";
import style from "./foods.module.css";

const getFoods = async (search) => {
  const res = await fetch(
    `https://taxi-kitchen-api.vercel.app/api/v1/foods/random?search=${search}`,
    {
      next: { revalidate: 10 }, // ISR
    }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch foods");
  }

  const data = await res.json();

  // simulate loading
  await new Promise((resolve) => setTimeout(resolve, 3000));

  return data.foods ?? [];
};

export const metadata = {
  title: "All Foods",
  description: "Best FastFood",
};

export default async function FoodsPage({ searchParams }) {
  const search =  "";
  const foods = await getFoods(search);

  return (
    <div>
      <h2 className={`text-4xl font-bold ${style.bgred}`}>
        Total <span className="text-yellow-500">{foods.length}</span> Found
      </h2>

      <div className="my-4">
        <InputSearch />
      </div>

      <div className="flex gap-5">
        {/* Foods */}
        <div className="flex-1 grid grid-cols-3 my-5 gap-2">
          {foods.length === 0 ? (
            <p className="text-gray-500 col-span-3">No foods found</p>
          ) : (
            foods.map((food) => (
              <FoodCard
                key={food.id || food._id} 
                food={food}
              />
            ))
          )}
        </div>

        {/* Cart */}
        <div className="w-[250px] border-2 rounded-xl p-4">
          <h2 className="text-2xl font-bold">Cart Item</h2>
          <hr className="my-2" />
          <CartItem />
        </div>
      </div>
    </div>
  );
}
