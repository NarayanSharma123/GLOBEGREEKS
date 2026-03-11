import mongoose from "mongoose";

const helpSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      default: "Help Center",
      unique: true,
    },
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    version: {
      type: Number,
      default: 1,
    },
    rules: [
      {
        ruleNumber: { type: Number, default: 1 },
        title: { type: String },
        content: { type: String },
        subtitle: [
          {
            title: String,
            subContent: String,
          },
        ],
      },
    ],
  },
  { timestamps: true },
);

export default mongoose.model("Help", helpSchema);
