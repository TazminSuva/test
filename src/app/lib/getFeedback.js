import { connect } from "./dbConnect.js";

export default async function getFeedback() {
  const collection = await connect("feedback");

  const feedback = await collection
    .find()
    .sort({ createdAt: -1 })
    .toArray();

  return feedback.map((fd) => ({
    ...fd,
    _id: fd._id.toString(),    
    createdAt: fd.createdAt
  }));
}