"use client";
import { useState, useEffect } from "react";
import { format } from "date-fns";
import { FiUser, FiTrash2 } from "react-icons/fi";

const FeedbackCard = ({ feedback, onDelete }) => {
  const { feedback: message, createdAt, _id } = feedback;

  const [formattedDate, setFormattedDate] = useState("");

  // Format date on client only
  useEffect(() => {
    if (createdAt) {
      const parsed = new Date(createdAt);
      if (!isNaN(parsed)) {
        setFormattedDate(format(parsed, "dd MMM yyyy"));
      }
    }
  }, [createdAt]);

  const handleDelete = async () => {
    const confirmed = confirm("Are you sure you want to delete?");
    if (!confirmed) return;

    try {
      const res = await fetch(`/api/feedback/delete/${_id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Delete failed");
      onDelete(_id);
    } catch (err) {
      console.error(err);
      alert("Failed to delete");
    }
  };

  return (
    <div className="flex items-start justify-between bg-white rounded-xl shadow-md p-4">
      <div className="flex-1 flex items-start gap-3">
        <FiUser className="text-gray-700 text-2xl mt-1" />
        <div>
          <p className="text-gray-800">{message}</p>
          {formattedDate && (
            <p className="text-xs text-gray-500 mt-1">{formattedDate}</p>
          )}
        </div>
      </div>
      <button
        onClick={handleDelete}
        className="ml-4 bg-red-500 hover:bg-red-600 text-white p-2 rounded-lg"
      >
        <FiTrash2 />
      </button>
    </div>
  );
};

export default FeedbackCard;
