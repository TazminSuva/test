import React from "react";

const FoodSkeleton = () => {
  return (
    <div className="max-w-4xl mx-auto p-6 animate-pulse">
      {/* Image Skeleton */}
      <div className="w-full h-64 md:h-96 bg-gray-300 rounded-lg mb-6" />

      {/* Text Skeleton */}
      <div className="space-y-3">
        <div className="h-8 bg-gray-300 rounded w-3/4" />
        <div className="h-6 bg-gray-300 rounded w-1/2" />
        <div className="h-8 bg-gray-300 rounded w-1/4" />
      </div>

      {/* Buttons Skeleton */}
      <div className="mt-6 flex gap-4">
        <div className="h-10 w-32 bg-gray-300 rounded-lg" />
        <div className="h-10 w-32 bg-gray-300 rounded-lg" />
      </div>
    </div>
  );
};

export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <FoodSkeleton />
    </div>
  );
}
