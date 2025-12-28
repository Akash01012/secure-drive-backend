import mongoose from "mongoose";

const accessLogSchema = new mongoose.Schema(
  {
    fileId: mongoose.Schema.Types.ObjectId,
    ip: String,
    userAgent: String
  },
  { timestamps: true }
);

export default mongoose.model("AccessLog", accessLogSchema);
