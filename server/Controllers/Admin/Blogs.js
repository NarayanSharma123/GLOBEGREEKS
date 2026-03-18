import Blogs from "../../Models/Blogs.js";
import Like from "../../Models/Like.js";
import View from "../../Models/View.js";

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

export const GetBlogsByAdmin = async (req, res) => {
  try {
    const blogs = await Blogs.find();
    if (!blogs) return res.status(400).json({ messge: "Blogs does not esist" });

    const trendingBlogs = await Blogs.find().sort({ viewsCount: -1 }).limit(5);

    res.status(200).json({ blogs, trendingBlogs });
  } catch (error) {
    res.status(500).json("Error get blog data:--", error);
  }
};

export const addBlogsByAdmin = async (req, res) => {
  try {
    const { title, content, tags, category, viewsCount, likesCount } = req.body;
    const imageUrl = req.file.path;

    if (!title || !content || !imageUrl || !category || !tags) {
      return res.status(400).json({ message: "All fields are required!" });
    }

    const tagsArray = tags.split(",").map((tag) => tag.trim());

    const slug = await generateUniqueSlug(title);

    const newBlog = new Blogs({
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

    // res.status(200).json({ message: "New blog successfully added!" }, newBlog);
    res.status(200).json({
      message: "New blog successfully added!",
      blog: newBlog,
    });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

export const updateBlogByAdmin = async (req, res) => {
  try {
    const id = req.params.id;
    const { title, content, tags, category, viewsCount, likesCount } = req.body;
    let imageUrl;
    if (req.file) {
      imageUrl = req.file.path;
    }

    const existingBlog = await Blogs.findById(id);
    if (!existingBlog) {
      return res.status(404).json({ message: "Blog not found" });
    }
    let tagsArray;
    if (tags) {
      tagsArray = tags.split(",").map((tag) => tag.trim());
    }
    const updatedBlog = await Blogs.findByIdAndUpdate(
      id,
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
      message: "Successfully updated blog",
      blog: updatedBlog,
    });
  } catch (error) {
    res.status(500).json({
      message: "Update blog data error",
      error: error.message,
    });
  }
};

export const deleteBlogsByAdmin = async (req, res) => {
  try {
    const id = req.params.id;

    const deletedBlog = await Blogs.findByIdAndDelete(id);
    if (!deletedBlog)
      return res.status(400).json({ message: "Blog does not exist." });

    res.status(200).json(deletedBlog);
  } catch (error) {
    res.status(500).json({ message: "Delete blog error:--", error });
  }
};

// Blog Categories Count
export const BlogCategoryCountChart = async (req, res) => {
  try {
    const categoryStates = await Blogs.aggregate([
      {
        $match: {
          category: { $ne: null },
        },
      },
      {
        $group: {
          _id: { $toLower: "$category" },
          count: { $sum: 1 },
        },
      },
      { $sort: { count: -1 } },
    ]);

    const formattedData = categoryStates.map((item) => ({
      name: item._id,
      value: item.count,
    }));

    res.status(200).json({
      success: true,
      data: formattedData,
    });
  } catch (error) {
    res.status(500).json({
      message: "Fetch blog category count error",
      error: error.message,
    });
  }
};

// summary
export const GetBlog_DashboardSummary = async (req, res) => {
  try {
    const blogs = await Blogs.find();

    const totalLikes = await Like.countDocuments();
    const totalViews = await View.countDocuments();
    const totalBlogs = await Blogs.countDocuments();

    let avgLikes = 0;
    let avgViews = 0;

    if (totalBlogs > 0) {
      avgLikes = totalLikes / totalBlogs;
      avgViews = totalViews / totalBlogs;
    }

    avgLikes = Number(avgLikes.toFixed(2));
    avgViews = Number(avgViews.toFixed(2));

    if (!blogs)
      return res.status(400).json({ message: "Blog does not exists." });

    res.status(200).json({
      success: true,
      message: "Dashboard summary fetched successfully",
      totalBlogs,
      totalViews,
      totalLikes,
      avgLikes,
      avgViews,
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Get blog dashboard summary error:--", error });
  }
};
