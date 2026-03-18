import mongoose from "mongoose";

const blogSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    img: { type: String, required: true },
    content: { type: String, required: true, trim: true },
    tags: [{ type: String, trim: true }],
    category: { type: String, required: true },
    slug: {
      type: String,
      unique: true,
      index: true,
    },

    viewsCount: { type: Number, default: 0 },
    likesCount: { type: Number, default: 0 },
  },
  { timestamps: true },
);

export default mongoose.model("Blog", blogSchema);
