import mongoDB from "../models/mongoDB.js";
export default async function getTaskById(taskId, userId) {
  try {
    const response = await mongoDB.findById("Task", taskId);
    if (userId !== response.userId) {
      throw { error: "Action Rejected!", status: 400 };
    }
    if (response === null) {
      throw { error: "No such data found!", status: 400 };
    }
    return { data: response };
  } catch (error) {
    throw error;
  }
}
