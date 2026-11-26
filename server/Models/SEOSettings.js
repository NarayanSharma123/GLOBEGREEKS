import mongoose from "mongoose";

const seoSettingSchema = new mongoose.Schema(
  {
    // GENERAL SEO
    websiteName: {
      type: String,
      required: true,
      trim: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },

    description: {
      type: String,
      required: true,
      trim: true,
      maxlength: 1100,
    },

    keywords: {
      type: [String],
      default: [],
    },

    websiteUrl: {
      type: String,
      required: true,
      trim: true,
    },

    defaultAuthor: {
      type: String,
      trim: true,
      default: "GLOBEGREEKS Team",
    },

    defaultSeoImage: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  },
);

const SEOSetting = mongoose.model("SEOSetting", seoSettingSchema);

export default SEOSetting;
