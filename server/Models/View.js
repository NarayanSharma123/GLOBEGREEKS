import mongoose from "mongoose";

const viewSchema = new mongoose.Schema(
  {
    blogId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Blog",
      required: true,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    ipAddress: {
      type: String,
    },
  },
  { timestamps: true },
);

viewSchema.index({ blogId: 1, userId: 1 }, { unique: true });

export default mongoose.model("View", viewSchema);
