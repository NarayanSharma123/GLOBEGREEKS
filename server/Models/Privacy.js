import mongoose from "mongoose";

const privacySchema = new mongoose.Schema(
  {
    type: {
      type: String,
      default: "privacy_policy",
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
      },
    ],
  },
  { timestamps: true },
);

export default mongoose.model("PrivacyPolicy", privacySchema);
