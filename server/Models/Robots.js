import mongoose from "mongoose";

const robotsSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      default: "default",
      unique: true,
    },

    rules: {
      type: String,
      required: true,
      default: `User-agent: *
Allow: /

Disallow: /admin/
Disallow: /profile/
Disallow: /search`,
    },
  },
  {
    timestamps: true,
  },
);

const Robots = mongoose.model("Robots", robotsSchema);

export default Robots;
