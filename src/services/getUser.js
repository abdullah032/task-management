import mongoDB from "../models/mongoDB.js";

export default async function getUser(filter) {
  try {
    const response = await mongoDB.find("User", filter);
    if (response === null) throw response;
    return response;
  } catch (error) {
    throw error;
  }
}
