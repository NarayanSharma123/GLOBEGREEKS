import dotenv from "dotenv";
dotenv.config();

import mongoose from "mongoose";
import Blogs from "./Models/Blogs.js";


mongoose.connect(process.env.DBURL)
  .then(async () => {
    console.log("DB Connected");

    const slugify = (title) => {
      return title
        .toLowerCase()
        .trim()
        .replace(/ /g, "-")
        .replace(/[^\w-]+/g, "");
    };

    const blogs = await Blogs.find();

    for (let blog of blogs) {
      if (!blog.slug) {
        let baseSlug = slugify(blog.title);
        let slug = baseSlug;
        let count = 1;

        while (await Blogs.findOne({ slug })) {
          slug = `${baseSlug}-${count}`;
          count++;
        }

        blog.slug = slug;
        await blog.save();

        console.log("Updated:", slug);
      }
    }

    console.log("Migration Done ✅");
    process.exit();
  })
  .catch(err => console.log(err));