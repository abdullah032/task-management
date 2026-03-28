import mongoose from "mongoose";
import Schema from "./tempSchema.js";
const OTP = mongoose.model("OTP", Schema);

export default OTP;
