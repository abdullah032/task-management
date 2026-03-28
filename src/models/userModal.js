import mongoose from "mongoose";
import Schema from "./userSchema.js";

const userModal = mongoose.model("user", Schema);

export default userModal;
