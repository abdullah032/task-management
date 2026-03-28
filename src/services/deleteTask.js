import mongoDB from "../models/mongoDB.js";

export default async function deleteTask(id, uId) {
  try {
    const response = await mongoDB.del("Task", { _id: id, userId: uId });
    if (response === null) throw response;
    return response;
  } catch (error) {
    throw { error: "Bad request!", status: 400 };
  }
}
