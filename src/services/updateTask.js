import mongoose from "mongoose";
import mongoDB from "../models/mongoDB.js";

export default async function updateTask(id, uId, data) {
  try {
    // Update Task
    const response = await mongoDB.update(
      "Task",
      { _id: id, userId: uId },
      data,
    );

    // The task did not found
    if (response === null) throw { error: "No such data found!", status: 400 };

    return response;
  } catch (error) {
    throw error;
  }
}
