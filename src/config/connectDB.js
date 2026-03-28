import mongoose from "mongoose";
import { config } from "./env.js";
async function connectDB() {
  try {
    await mongoose.connect(config.dbUrl);
    console.log("App connected to mongoDB!");
  } catch (error) {
    console.log(error);
    process.exit(1); // This kills the app so your server manager (like PM2) can try to restart it.
  }
}

connectDB();
