import { connect } from "@/app/lib/dbConnect";
import { ObjectId } from "mongodb";
import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";

// Connect to feedback collection
const getCollection = async () => {
  const db = await connect(); // connect returns db
  return db.collection("feedback");
};

// GET all feedback
export async function GET() {
  const feedbackCollection = await getCollection();
  const result = await feedbackCollection.find({}).sort({ date: -1 }).toArray();
  return NextResponse.json({ status: 200, data: result });
}

// POST new feedback
export async function POST(request) {
  const { message } = await request.json();

  if (!message || typeof message !== "string") {
    return NextResponse.json({ status: 400, message: "Please send a message" });
  }

  const feedbackCollection = await getCollection();
  const newFeedback = { message, date: new Date().toISOString() };
  await feedbackCollection.insertOne(newFeedback);

  revalidatePath("/feedback"); // refresh cache

  return NextResponse.json({ status: 201, data: newFeedback });
}

// DELETE feedback
export async function DELETE(request, { params }) {
  const { id } = params;
  if (id.length !== 24) {
    return NextResponse.json({ status: 400, message: "Send correct ID" });
  }
  const feedbackCollection = await getCollection();
  const result = await feedbackCollection.deleteOne({ _id: new ObjectId(id) });
  revalidatePath("/feedback");
  return NextResponse.json({ status: 200, data: result });
}

// PATCH feedback
export async function PATCH(request, { params }) {
  const { id } = params;
  const { message } = await request.json();

  if (id.length !== 24 || !message) {
    return NextResponse.json({ status: 400, message: "Invalid ID or message" });
  }

  const feedbackCollection = await getCollection();
  const result = await feedbackCollection.updateOne(
    { _id: new ObjectId(id) },
    { $set: { message } }
  );

  revalidatePath("/feedback");
  return NextResponse.json({ status: 200, data: result });
}
