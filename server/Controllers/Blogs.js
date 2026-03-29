import Blogs from "../Models/Blogs.js";
import Like from "../Models/Like.js";
import View from "../Models/View.js";

const slugify = (title) => {
  return title
    .toLowerCase()
    .trim()
    .replace(/ /g, "-")
    .replace(/[^\w-]+/g, "");
};

const generateUniqueSlug = async (title) => {
  let baseSlug = slugify(title);
  let slug = baseSlug;
  let count = 1;

  while (await Blogs.findOne({ slug })) {
    slug = `${baseSlug}-${count}`;
    count++;
  }

  return slug;
};

export const addBlogs = async (req, res) => {
  try {
    const { title, img, content, tags, category, viewsCount, likesCount } =
      req.body;
    if (!title || !content || !category || !tags) {
      return res.status(400).json({ message: "All fields are required!" });
    }

    const slug = await generateUniqueSlug(title);

    const newBlog = new Blogs({
      title,
      slug,
      img,
      content,
      tags,
      viewsCount,
      likesCount,
      category,
    });

    await newBlog.save();

    // res.status(200).json({ message: "New blog successfully added!" }, newBlog);
    res.status(200).json({
      message: "New blog successfully added!",
      blog: newBlog,
    });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

export const getBlogs = async (req, res) => {
  try {
    // new blogs
    const newBlogs = await Blogs.find().sort({ createdAt: -1 }).limit(9);

    // trending blogs
    const trendingBlogs = await Blogs.find().sort({ viewsCount: -1 }).limit(9);

    // populer blogs
    const populerBlogs = await Blogs.find().sort({ likesCount: -1 }).limit(9);

    // all blogs
    const allBlogs = await Blogs.find().sort({ createdAt: -1 });
    if (allBlogs.length === 0) {
      return res.status(400).json({ message: "No Blogs Found" });
    }

    res.status(200).json({ newBlogs, trendingBlogs, populerBlogs, allBlogs });
  } catch (error) {
    res.status(500).json({ message: "server error" });
  }
};

export const getSingleBlogData = async (req, res) => {
  try {
    // const id = req.params.id;
    const { slug } = req.params;

    const blog = await Blogs.findOne({ slug });

    if (!blog) {
      return res.status(404).json({ message: "Blog not found" });
    }

    res.status(200).json(blog);
  } catch (error) {
    res.status(500).json({ message: "server error" });
  }
};

// search function
export const getSearch = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) res.status(400).json({ message: "Search query required" });

    const blogs = await Blogs.find({
      $or: [
        { title: { $regex: query, $options: "i" } },
        { tags: { $regex: query, $options: "i" } },
        { category: { $regex: query, $options: "i" } },
      ],
    });

    res.status(200).json(blogs);
  } catch (error) {
    res.status(500).json({ message: "Search Failed!", error });
  }
};

// like/unlike
export const toggleLike = async (req, res) => {
  try {
    const blogId = req.params.id;
    const userId = req.user._id;

    const existingLike = await Like.findOne({ blogId, userId });

    if (existingLike) {
      await Like.deleteOne({ _id: existingLike._id });

      await Blogs.findByIdAndUpdate(blogId, {
        $inc: { likesCount: -1 },
      });

      return res.status(200).json({
        message: "Unliked Successfully",
        isLiked: false,
      });
    } else {
      await Like.create({ blogId, userId });

      await Blogs.findByIdAndUpdate(blogId, {
        $inc: { likesCount: 1 },
      });

      return res.status(200).json({
        message: "Liked Successfully",
        isLiked: true,
      });
    }
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ message: "Already liked" });
    }

    return res.status(500).json({ message: "Toggle like error", error });
  }
};

// views
export const views = async (req, res) => {
  try {
    const blogId = req.params.id;
    const userId = req.user?._id || null;
    const ipAddress =
      req.headers["x-forwarded-for"]?.split(",")[0] || req.socket.remoteAddress;
    console.log("USER 👉", req.user);

    try {
      await View.create({
        blogId,
        userId,
        ipAddress,
      });

      await Blogs.findByIdAndUpdate(blogId, {
        $inc: { viewsCount: 1 },
      });

      return res.status(200).json({
        message: "View counted",
      });
    } catch (err) {
      // duplicate view
      if (err.code === 11000) {
        return res.status(200).json({
          message: "View already counted",
        });
      }
      throw err;
    }
  } catch (error) {
    console.log("VIEW ERROR 👉", error);
    return res.status(500).json({
      message: "View error",
      error: error.message,
    });
  }
};
