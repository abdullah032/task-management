import mongoDB from "../models/mongoDB.js";
import countItems from "./countItems.js";

export default async function createTask(data) {
  try {
    // Create task
    const response = await mongoDB.create("Task", data);

    return response;
  } catch (error) {
    console.log(error);
    throw error;
  }
}
