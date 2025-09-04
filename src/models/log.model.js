import mongoose from "mongoose";

const LogSchema = new mongoose.Schema(
  {
    actor: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    action: { type: String, required: true },
    entityType: { type: String, required: true },
    entityId: { type: mongoose.Schema.Types.ObjectId, required: true },
    description: { type: String }
  },
  { timestamps: { createdAt: "timestamp" } }
);

export default mongoose.model("Log", LogSchema);
