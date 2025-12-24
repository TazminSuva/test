import Link from "next/link";
import React from "react";
 //export function generateStaticParams(){
 // return [{id: "52788"}, {id: "52955"}, {id: "52926"}];

//}
export async function generateMetadata({params}){
  const {id} = await params;
  const res = await fetch(
  `https://taxi-kitchen-api.vercel.app/api/v1/foods/${id}`,
  );
  const {details ={}}= await res.json();
  return {
    title: details.title,
    generator: "Next.js",
    applicationName: "Next.js",
    referrer: "origin-when-cross-origin",
    keywords: ["Next.js", "React", "JavaScript"],
    authors: [{ name: "Seb"}, {name: "Josh", url: "https://netjs.org"} ],
    creator: "Jiachi Liu",
    publisher: "Sebastian Markbage",
    formatDetection :{
email: false,
address: false,
telephone: false,
    },
  }
}


// Fetch single food by ID
const getSingleFood = async (id) => {
  try {
    const res = await fetch(
      `https://taxi-kitchen-api.vercel.app/api/v1/foods/${id}`,
      { cache: "no-store" }
    );
    if (!res.ok) return null;
    const data = await res.json();
    return data.details;
  } catch (err) {
    console.error(err);
    return null;
  }
};

// Skeleton
const FoodSkeleton = () => {
  return (
    <div className="max-w-4xl mx-auto p-6 animate-pulse">
      <div className="w-full h-64 md:h-96 bg-gray-300 rounded-lg mb-6" />
      <div className="space-y-3">
        <div className="h-8 bg-gray-300 rounded w-3/4" />
        <div className="h-6 bg-gray-300 rounded w-1/2" />
        <div className="h-8 bg-gray-300 rounded w-1/4" />
      </div>
      <div className="mt-6 flex gap-4">
        <div className="h-10 w-32 bg-gray-300 rounded-lg" />
        <div className="h-10 w-32 bg-gray-300 rounded-lg" />
      </div>
    </div>
  );
};

const FoodPage = async ({ params }) => {
  //const {id} = params;
  console.log(params);

  if (!id) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h2 className="text-xl font-semibold text-red-600">
          Invalid Food ID
        </h2>
      </div>
    );
  }
  return (
    <div className="max-w-4xl mx-auto p-6">
      {/* Image */}
      <div className="w-full h-64 md:h-96 overflow-hidden rounded-lg shadow-md mb-6">
        <img
          src={food.foodImg}
          alt={food.title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Info */}
      <div className="space-y-3">
        <h1 className="text-3xl font-bold text-gray-800">{food.title}</h1>
        <p className="text-lg text-gray-600">Category: {food.category}</p>
        <p className="text-2xl font-semibold text-green-600">৳ {food.price}</p>
      </div>

      {/* Buttons */}
      <div className="flex gap-4 mt-6">
        {food.video && (
          <a
            href={food.video}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 bg-red-600 text-white py-3 rounded-lg text-center hover:bg-red-700"
          >
            Watch Video
          </a>
        )}

        <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition">
          Add to Cart
        </button>

 

<Link href="/foods" className="border border-gray-300 hover:bg-gray-100 text-gray-700 px-4 py-2 rounded-lg transition text-center">
  Back to Foods
</Link>
   
      </div>
    </div>
  );
};

export default FoodPage;
