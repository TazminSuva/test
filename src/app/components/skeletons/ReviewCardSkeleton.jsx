
"use client";

import React, { useState } from "react";

// Skeleton Component for loading
export const ReviewCardSkeleton = () => (
  <div className="p-4 border rounded-lg shadow-sm bg-gray-200 animate-pulse space-y-3">
    <div className="flex items-center gap-3">
      <div className="w-12 h-12 rounded-full bg-gray-300" />
      <div className="space-y-2 flex-1">
        <div className="h-4 w-1/3 bg-gray-300 rounded"></div>
        <div className="h-3 w-1/2 bg-gray-300 rounded"></div>
      </div>
    </div>
    <div className="h-4 w-full bg-gray-300 rounded"></div>
    <div className="h-4 w-5/6 bg-gray-300 rounded"></div>
    <div className="h-6 w-24 bg-gray-300 rounded"></div>
  </div>
);

// ReviewCard Component
const ReviewCard = ({ review }) => {
  const [likes, setLikes] = useState(review.likes || 0);

  return (
    <div className="p-4 border rounded-lg shadow-sm bg-white space-y-3">
      {/* User Info */}
      <div className="flex items-center gap-3">
        <img
          src={review.photo || "/default-avatar.png"}
          alt={review.user}
          className="w-12 h-12 rounded-full object-cover"
        />
        <div className="flex flex-col">
          <span className="font-semibold text-gray-800">{review.user}</span>
          <span className="text-sm text-gray-500">{review.email}</span>
        </div>
        <span className="ml-auto text-sm text-gray-400">{review.date}</span>
      </div>

      {/* Review Text */}
      <div className="space-y-1">
        <p className="text-gray-600">{review.review}</p>
        <div className="flex items-center gap-1 text-yellow-500 font-semibold">
          {Array.from({ length: review.rating }).map((_, i) => (
            <span key={i}>⭐</span>
          ))}
        </div>
      </div>

      {/* Like Button */}
      <button
        className="flex items-center gap-1 text-blue-600 hover:text-blue-800 font-medium"
        onClick={() => setLikes(likes + 1)}
      >
        👍 {likes}
      </button>
    </div>
  );
};

export default ReviewCard;
