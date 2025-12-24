"use client";

import React, { useState } from "react";

// ReviewCard Component
const ReviewCard = ({ review }) => {
  const [likes, setLikes] = useState(review.likes || 0);
  const [dislikes, setDislikes] = useState(review.dislikes || 0);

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

      {/* Like & Dislike Buttons */}
      <div className="flex gap-4">
        <button
          className="flex items-center gap-1 text-blue-600 hover:text-blue-800 font-medium"
          onClick={() => setLikes(likes + 1)}
        >
          👍 {likes}
        </button>

        <button
          className="flex items-center gap-1 text-red-600 hover:text-red-800 font-medium"
          onClick={() => setDislikes(dislikes + 1)}
        >
          👎 {dislikes}
        </button>
      </div>
    </div>
  );
};

export default ReviewCard;
