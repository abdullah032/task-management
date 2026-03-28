import mongoose from "mongoose";
import Schema from "./taskSchema.js";

const task = new mongoose.model("task", Schema);

export default task;
