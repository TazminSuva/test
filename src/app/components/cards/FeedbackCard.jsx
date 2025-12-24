"use client";
import { format } from "date-fns";

const FeedbackCard = ({ feedback }) => {
  if (!feedback) return null; // 🔐 safety guard

  const { message, date } = feedback;

  return (
    <div className="bg-white rounded-xl shadow-md p-4 space-y-2">
      <p className="text-gray-800">{message}</p>
      <p className="text-xs text-gray-400">
        {date ? format(new Date(date), "dd MMM yyyy") : ""}
      </p>
    </div>
  );
};
  
export default FeedbackCard;
