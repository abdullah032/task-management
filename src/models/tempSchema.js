import mongoose from "mongoose";

const Schema = new mongoose.Schema(
  {
    email: { type: String, required: true },
    username: { type: String, required: true },
    hash: { type: String, required: true },
    salt: { type: String, required: true },
    role: { type: String, required: true },

    isEmailVerified: { type: Boolean, default: false },
    expireAt: {
      type: Date,
      index: { expires: 0 },
    },
  },

  { timestamps: true },
);

export default Schema;
// ◼ User (Type):
// ◼ email: String
// ◼ username: String
// ◼ hash: String
// ◼ salt: String
// ◼ role: String (user | admin)
// ◼ createdAt: Date
