import mongoDB from "../models/mongoDB.js";

export default async function updateUser(id, data) {
  try {
    const response = await mongoDB.update("User", { _id: id }, data);
    if (response === null) throw response;
    return response;
  } catch (error) {
    throw error;
  }
}
