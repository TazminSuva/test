"use client";

import { useRouter } from "next/navigation";
import React, { useState } from "react";

const FeedbackForm = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const message = e.target.message.value;

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER}/api/feedback/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message }),
      });

      const data = await res.json();

      if (data.insertedId) {
        alert("Feedback added successfully!");
        router.push("/feedback");
      } else {
        alert("Failed to add feedback");
      }
    } catch (err) {
      console.error("Error:", err);
      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto mt-10 p-6 bg-white shadow-md rounded-lg">
      <form onSubmit={handleSubmit} className="space-y-5">
        <textarea
          required
          name="message"
          placeholder="Write your feedback here..."
          className="w-full border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
          rows={6}
        ></textarea>

        <button
          type="submit"
          disabled={loading}
          className={`w-full py-3 rounded-lg text-white font-semibold ${
            loading ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700"
          } transition`}
        >
          {loading ? "Submitting..." : "Add Feedback"}
        </button>
      </form>
    </div>
  );
};

export default FeedbackForm;
