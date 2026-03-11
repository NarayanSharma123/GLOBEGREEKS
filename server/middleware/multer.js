import multer from "multer";
import { CloudinaryStorage } from "multer-storage-cloudinary";
import cloudinary from "../config/cloudinary.js";

const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: "GlobeGreeks_Images",
    allowed_formats: ["jpg", "png", "jpeg"],
  },
});

const uploads = multer({ storage });

export default uploads;
