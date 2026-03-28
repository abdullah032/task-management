import { config } from "../config/env.js";
import mongoDB from "../models/mongoDB.js";
import jwt from "../utils/jwt.js";

export default async function verifyEmail(verifyToken) {
  try {
    // Verify Token
    const verify = jwt.verify(verifyToken, config.appEmail.key);
    return verify;
  } catch (error) {
    throw error;
  }
}
