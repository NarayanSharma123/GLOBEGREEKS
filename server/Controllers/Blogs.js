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

export const addBlogByUser = async (req, res) => {
  try {
    const { title, content, tags, category, viewsCount, likesCount } = req.body;

    const userId = req.user._id;
    const imageUrl = req.file?.path || req.body.img;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Please log in to create a blog.",
      });
    }

    if (!title || !content || !category || !tags) {
      return res.status(400).json({ message: "All fields are required!" });
    }

    const slug = await generateUniqueSlug(title);

    const tagsArray = tags.split(",").map((tag) => tag.trim());

    const newBlog = new Blogs({
      user: userId,
      title,
      slug,
      img: imageUrl,
      content,
      tags: tagsArray,
      viewsCount,
      likesCount,
      category,
    });

    await newBlog.save();

    res.status(200).json({
      message: "New blog successfully added!",
      blog: newBlog,
    });
  } catch (error) {
    console.log("Add blog error: ", error);
    res
      .status(500)
      .json({ message: "Something went wrong, you cant add blog." });
  }
};

export const getBlogs = async (req, res) => {
  try {
    const allBlogs = await Blogs.find().populate("user");
    if (!allBlogs) {
      return res.status(404).json({ message: "No Blogs Found" });
    }

    res.status(200).json({
      success: true,
      message: "Blogs fetched successfully.",
      blogs: allBlogs,
    });
  } catch (error) {
    console.log("Blog get err:-- ", error);
    res.status(500).json({ success: false, message: "server error" });
  }
};

export const getSingleBlogData = async (req, res) => {
  try {
    const { slug } = req.params;

    const blog = await Blogs.findOne({ slug }).populate("user");

    if (!blog) {
      return res.status(404).json({
        success: false,
        message:
          "Oops! We couldn't find the blog you're looking for. It may have been removed or the link might be incorrect.",
      });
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
    }).populate("user");

    res.status(200).json(blogs);
  } catch (error) {
    res.status(500).json({ message: "Search Failed!", error });
  } 
};

// Popular Tag
export const GetPopularTags = async (req, res) => {
  try {
    const popularTags = await Blogs.aggregate([
      {
        $unwind: "$tags",
      },
      {
        $match: { tags: { $nin: ["", null] } },
      },
      {
        $group: {
          _id: { $toLower: { $trim: { input: "$tags" } } },
          count: { $sum: 1 },
        },
      },
      { $sort: { count: -1, _id: 1 } },
      { $limit: 10 },
      {
        $project: {
          _id: 0,
          name: "$_id",
          count: 1,
        },
      },
    ]);

    return res.status(200).json({
      success: true,
      tags: popularTags,
    });
  } catch (error) {
    console.error("Get Popular Tags Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch popular tags.",
    });
  }
};

// Category Count
export const GetCategoryCount = async (req, res) => {
  try {
    const categoryCount = await Blogs.aggregate([
      {
        $match: {
          category: { $nin: ["", null] },
        },
      },
      {
        $group: {
          _id: { $toLower: { $trim: { input: "$category" } } },
          count: { $sum: 1 },
        },
      },
      { $sort: { count: -1, _id: 1 } },
      { $limit: 10 },
      {
        $project: {
          _id: 0,
          name: "$_id",
          count: 1,
        },
      },
    ]);

    console.log("Category Counts:", categoryCount);

    return res.status(200).json({
      success: true,
      categoryCount,
    });
  } catch (error) {
    console.error("Get Category Count Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch popular tags.",
    });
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

// User Account
// Get Accounts Profile
export const getBlogsByUser = async (req, res) => {
  try {
    const userId = req.params.userId;
    // console.log("user: ", userId);

    const allBlogs = await Blogs.find({ user: userId });
    // console.log("All blog: ", allBlogs);
    if (!allBlogs) {
      // console.log("All blogs: ", allBlogs);
      return res.status(404).json({ message: "No Blogs Found" });
    }
    console.log("Blog length: ", allBlogs.length);

    res.status(200).json({
      success: true,
      message: "Blogs fetched successfully.",
      blogs: allBlogs,
      count: allBlogs.length,
    });
  } catch (error) {
    console.log("Blog get err:-- ", error);
    res.status(500).json({ success: false, message: "server error" });
  }
};

// Update Blogs
export const UpdateBlogByUser = async (req, res) => {
  try {
    const { title, content, tags, category, viewsCount, likesCount } = req.body;

    const userId = req.user._id;
    const blogId = req.params.id;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Please log in to update this blog.",
      });
    }

    let imageUrl;
    if (req.file) {
      imageUrl = req.file?.path;
    } else {
      imageUrl = req.body.img;
    }

    const existingBlog = await Blogs.findById(blogId);
    if (!existingBlog) {
      return res
        .status(404)
        .json({ success: false, message: "Blog not found" });
    }
 
    let tagsArray;
    if (tags) {
      tagsArray = tags.split(",").map((tag) => tag.trim());
    }

    const updatedBlog = await Blogs.findByIdAndUpdate(
      blogId,
      {
        title: title || existingBlog.title,
        content: content || existingBlog.content,
        category: category || existingBlog.category,
        tags: tagsArray || existingBlog.tags,
        viewsCount: viewsCount || existingBlog.viewsCount,
        likesCount: likesCount || existingBlog.likesCount,
        img: imageUrl || existingBlog.img,
      },
      { returnDocument: "after" },
    );

    res.status(200).json({
      message: "This blog updated successfully!",
      blog: updatedBlog,
    });
  } catch (error) {
    console.log("Update blog error: ", error);
    res
      .status(500)
      .json({ message: "Something went wrong, you cant update this blog." });
  }
};

// Delete Blogs
export const DeleteBlogByUser = async (req, res) => {
  try {
    const userId = req.user._id;
    const blogId = req.params.id;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Please log in to delete this blog.",
      });
    }

    const existingBlog = await Blogs.findById(blogId);
    if (!existingBlog) {
      return res
        .status(404)
        .json({ success: false, message: "Blog not found" });
    }

    const deletedBlog = await Blogs.findByIdAndDelete(blogId);

    res.status(200).json({
      message: "This blog deleted successfully!",
      blog: deletedBlog,
    });
  } catch (error) {
    console.log("Delete blog error: ", error);
    res
      .status(500)
      .json({ message: "Something went wrong, you cant delete this blog." });
  }
};

// Get Likes by user
export const GetAllLikesCountForUser = async (req, res) => {
  try {
    const userId = req.params.userId;
    if (!userId) {
      return res.status(400).json({
        success: false,
        message: "User ID is required.",
      });
    }

    const existingBlogs = await Blogs.find({ user: userId });

    const blogId = existingBlogs.map((blog) => blog._id);

    const existingLikes = await Like.find({ blogId: { $in: blogId } });

    const totalLikes = existingLikes.filter(
      (like) => like.userId.toString() !== userId.toString(),
    );

    res.status(200).json({
      success: true,
      message: "Successfully get likes data for user.",
      likes: totalLikes,
    });
  } catch (error) {
    console.log("Get Likes by user error: ", error);

    res.status(500).json({
      success: false,
      message: "Something went wrong, Can't get likes data for user.",
    });
  }
};

// Get Views by user
export const GetAllViewsCountForUser = async (req, res) => {
  try {
    const userId = req.params.userId;
    if (!userId) {
      return res.status(400).json({
        success: false,
        message: "User ID is required.",
      });
    }

    const existingBlogs = await Blogs.find({ user: userId });

    const blogId = existingBlogs.map((blog) => blog._id);

    const existingViews = View.find({ blogId: { $in: blogId } });

    const totalViews = (await existingViews).filter(
      (view) => view.userId.toString() !== userId.toString(),
    );
    res.status(200).json({
      success: true,
      message: "Successfully get views data for user.",
      views: totalViews,
    });
  } catch (error) {
    console.log("Get Views by user error: ", error);

    res.status(500).json({
      success: false,
      message: "Something went wrong, Can't get views data for user.",
    });
  }
};
