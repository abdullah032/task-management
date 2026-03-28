import { config } from "../config/env.js";
import mongoDB from "../models/mongoDB.js";
import jwt from "../utils/jwt.js";
import password from "../utils/password.js";
import sendEmail from "./sendEmail.js";

export default async function createUser(body) {
  try {
    //Find email in collection
    const user = await mongoDB.find(
      "User",
      { email: body.email },
      { email: true },
      { skip: 0, limit: 1 },
    );

    // IS email exist?
    if (user.length) {
      throw { error: "This email is already taken!", status: 409 };
    }

    // Generate hash and salt
    const salt = password.salt();
    const hash = password.hash(body.password, salt);

    // Assign hash, salt, and role to body
    body.hash = hash;
    body.salt = salt;
    body.role = "user";
    body.expireAt = new Date(Date.now() + 15 * 60 * 1000); //15 minutes

    // Create  user in OTP
    const tempUser = await mongoDB.create("OTP", body);

    // Generate email verification code or OTP
    const verificationToken = jwt.token(
      { _id: tempUser._id },
      config.appEmail.key,
      config.appEmail.expire,
    );

    // Send user verification email
    await sendEmail(
      tempUser.email,
      verificationToken,
      "/api/v1/user/create-user/",
    );

    // Send response
    return { msg: "Please verify you email" };
  } catch (error) {
    throw error;
  }
}
