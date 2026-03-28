import { config } from "../config/env.js";
import mongoDB from "../models/mongoDB.js";
import jwt from "../utils/jwt.js";
import passSecurity from "../utils/password.js";

export default async function login({ email, password }) {
  try {
    // body should include email and password

    // Check if user exist by email
    const user = await mongoDB.find(
      "User",
      { email },
      { email: true, username: true, hash: true, salt: true },
      { skip: 0, limit: 1 },
    );

    // If user does not exist
    if (!user.length) {
      throw { status: 404, error: "Incorrect email or password!" };
    }

    // Destructure user object
    const { hash, salt, email, username } = user[0];

    // Check is password correct
    if (!passSecurity.verify(password, hash, salt)) {
      throw { status: 404, error: "Incorrect email or password!" };
    }

    // Generate token
    const securityKey = config.jwt.Key;
    const expiryDate = config.jwt.expire;

    const token = jwt.token({ email, username }, securityKey, expiryDate);

    return { user: { email, username }, token };
  } catch (error) {
    next(error);
  }
}
