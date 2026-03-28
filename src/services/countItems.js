import mongoDB from "../models/mongoDB.js";

export default async function countItems(collection, filter) {
  try {
    const response = await mongoDB.countItems(collection, filter);

    return response;
  } catch (error) {
    console.log(error);

    throw error;
  }
}
