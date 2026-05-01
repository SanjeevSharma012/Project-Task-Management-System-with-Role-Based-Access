import mongoose from "mongoose";

const taskSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    projectId: { type: mongoose.Schema.Types.ObjectId, ref: "Project", required: true },
    assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    status: { type: String, default: "pending", enum: ["pending", "in-progress", "completed"] }
  },
  { timestamps: true }
);

export default mongoose.model("Task", taskSchema);