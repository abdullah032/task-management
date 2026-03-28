import mongoose from "mongoose";

const Schema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    isComplete: { type: Boolean, default: false },
    updateAt: { type: Date },
    userId: { type: String, required: true },
    description: { type: String },
    priority: { type: Number, required: true },
  },
  { timestamps: true },
);

Schema.pre("save", async function (next) {
  console.log("Pre hook run");
  if (this.isNew && !this.priority) {
    const Task = this.constructor;

    const lastTask = await Task.findOne({ userId: this.userId }).sort(
      "-priority",
    );

    this.priority = lastTask ? lastTask.priority + 1 : 1;
  }
  next();
});

export default Schema;
