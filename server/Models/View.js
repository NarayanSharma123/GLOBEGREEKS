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
      default: null, 
    },
    ipAddress: {
      type: String,
    },
  },
  { timestamps: true },
);

// for logged-in users
viewSchema.index(
  { blogId: 1, userId: 1 },
  { unique: true, partialFilterExpression: { userId: { $type: "objectId" } } },
);

// for guest users
viewSchema.index(
  { blogId: 1, ipAddress: 1 },
  { unique: true, partialFilterExpression: { userId: null } },
);

export default mongoose.model("View", viewSchema);
