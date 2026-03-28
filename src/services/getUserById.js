import mongoDB from "../models/mongoDB.js";

export default async function getUser(id) {
  try {
    const response = await mongoDB.findById("User", id);
    if (response === null) throw response;
    return response;
  } catch (error) {
    throw error;
  }
}
