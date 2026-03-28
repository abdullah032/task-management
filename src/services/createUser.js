import mongoDB from "../models/mongoDB.js";
export default async function createUser(response) {
  try {
    // find user
    const otp = await mongoDB.findById("OTP", String(response._id));

    // Check if user exist in temp collection
    if (otp === null)
      throw {
        status: 410,
        error: "Your session has expired. Please log in again.",
      };

    // update email verified
    otp.isEmailVerified = true;
    // Destructuring
    const { username, email, hash, salt, isEmailVerified, role } = otp;
    const newUser = { username, email, hash, salt, isEmailVerified, role };
    // Create user
    const user = await mongoDB.create("User", newUser);
    return user;
  } catch (error) {
    throw error;
  }
}
