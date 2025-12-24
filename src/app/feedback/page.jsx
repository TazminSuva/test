"use  client";
import FeedbackCard from "../components/cards/FeedbackCard";
import Link from "next/link";
import getFeedback from "../lib/getFeedback"; // আপনার getFeedback.js

export const metadata = { title: "Feedback" };

export default async function FeedbackPage() {
  const feedback = await getFeedback(); // MongoDB থেকে fetch

  console.log("Fetched feedback:", feedback); // 🔴 Terminal এ data দেখবেন

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      <h2 className="text-2xl font-bold mb-4">
        {feedback.length} Feedback found
      </h2>

      <Link href="/feedback/add" className="btn mb-6 inline-block">
        Add Feedback
      </Link>

      <div className="space-y-5">
        {feedback.length === 0 ? (
          <p className="text-gray-500">No feedback found</p>
        ) : (
          feedback.map((fd) => (
            <FeedbackCard key={fd._id} feedback={fd} />
          ))
        )}
      </div>
    </div>
  );
}
