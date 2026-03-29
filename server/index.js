import dotenv from "dotenv";
dotenv.config();

import express from "express";
const app = express();

import mongoose from "mongoose";
import cors from "cors";

import { v2 as cloudinary } from "cloudinary";

import BlogRoutes from "./Routes/Blogs.js";
import UsersRoutes from "./Routes/Users.js";
import PrivacyRoutes from "./Routes/Privacy.js";
import TermsRoutes from "./Routes/Terms.js";
import HelpRoutes from "./Routes/Help.js";

import UserAdminRoutes from "./Routes/Admin/Users.js";
import BlogsAdminRoutes from "./Routes/Admin/Blogs.js";
import PrivacyAdminRoutes from "./Routes/Admin/Privacy.js";
import TermsAdminRoutes from "./Routes/Admin/Terms.js";
import HelpAdminRoutes from "./Routes/Admin/Help.js";
import TotalLikesAdminRoutes from "./Routes/Admin/TotalLikes.js";
import TotalViewsAdminRoutes from "./Routes/Admin/TotalViews.js";

// mongodb connect
if (!mongoose.connection.readyState) {
  mongoose
    .connect(process.env.DBURL)
    .then(() => {
      console.log("Mongodb Connected");
    })
    .catch((error) => {
      console.log("Mongodb error:--", error);
    });
}

// Middlewares
app.use(
  cors({
    origin: process.env.FRONTEND_URL,
    credentials: true,
  }),
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// routes
app.use("/blog", BlogRoutes);
app.use("/api/users", UsersRoutes);
app.use("/api", PrivacyRoutes);
app.use("/api", TermsRoutes);
app.use("/api", HelpRoutes);

// Admin Routes
app.use("/api/admin", UserAdminRoutes);
app.use("/api/admin/blogs", BlogsAdminRoutes);
app.use("/api/admin/privacy", PrivacyAdminRoutes);
app.use("/api/admin/terms", TermsAdminRoutes);
app.use("/api/admin/help", HelpAdminRoutes);
app.use("/api/admin", TotalLikesAdminRoutes);
app.use("/api/admin", TotalViewsAdminRoutes);

app.get("/", (req, res) => {
  res.send("GlobeGreeks App successfully running on the server");
});

app.set("trust proxy", true);

// Port
const PORT = process.env.PORT || 8000;
// server start
app.listen(PORT, () => {
  console.log(`GlobeGreeks App running on port ${PORT}`);
});
