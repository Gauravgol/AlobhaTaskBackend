import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, index: true },
    password: { type: String, required: true },
    role: { type: String, enum: ["admin", "user"], default: "user" },
    teams: [{ type: mongoose.Schema.Types.ObjectId, ref: "Team" }]
  },
  { timestamps: true }
);

export default mongoose.model("User", UserSchema);
