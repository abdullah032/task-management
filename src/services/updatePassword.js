import mongoDB from "../models/mongoDB.js";

export default async function updatePassword(id, hash, salt) {
  try {
    await mongoDB.update("User", { _id: id }, { hash, salt });
  } catch (error) {
    throw error;
  }
}
