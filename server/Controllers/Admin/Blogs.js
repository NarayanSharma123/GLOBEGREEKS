import Blogs from "../../Models/Blogs.js";
import Like from "../../Models/Like.js";
import View from "../../Models/View.js";

export const GetBlogsByAdmin = async (req, res) => {
  try {
    const blogs = await Blogs.find().populate("user");
    if (!blogs)
      return res.status(404).json({ messge: "Blogs does not exists" });

    res.status(200).json({
      success: true,
      message: "Blogs fetched by admin successfully.",
      blogs,
    });
  } catch (error) {
    res.status(500).json("Error get blog data:--", error);
  }
};

export const GetSingleBlogsByAdmin = async (req, res) => {
  try {
    const id = req.params.id;

    const blogs = await Blogs.findById(id);
    if (!blogs) return res.status(404).json({ messge: "This Blog not found." });

    res.status(200).json({
      success: true,
      message: "This Blog fetched by admin successfully.",
      blog: blogs,
    });
  } catch (error) {
    res.status(500).json("Error while get this blog data:--", error);
  }
};

export const SearchBlogsByAdmin = async (req, res) => {
  try {
    const { q } = req.query;
    if (!q) {
      return res
        .status(400)
        .json({ success: false, message: "Search query required." });
    }

    const blogs = await Blogs.find({
      $or: [
        { title: { $regex: q, $options: "i" } },
        { tags: { $regex: q, $options: "i" } },
        { category: { $regex: q, $options: "i" } },
      ],
    });

    if (!blogs)
      return res.status(404).json({ messge: "Blogs does not exists" });

    res.status(200).json({
      success: true,
      message: "Blogs searched by admin successfully.",
      blogs,
    });
  } catch (error) {
    console.log("Error while search blog:--", error);
    res.status(500).json("Error while search blog:--", error);
  }
};

export const updateBlogByAdmin = async (req, res) => {
  try {
    const id = req.params.id;
    const { title, content, tags, category, viewsCount, likesCount } = req.body;

    let imageUrl;
    if (req.file) {
      imageUrl = req.file?.path;
    } else {
      imageUrl = req.body.img;
    }

    const existingBlog = await Blogs.findById(id);
    if (!existingBlog) {
      return res.status(404).json({ message: "Blog not found" });
    }

    console.log("Exist blog: ", existingBlog);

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

    console.log("Update blog: ", updatedBlog);

    res.status(200).json({
      message: "Successfully updated blog",
      blog: updatedBlog,
    });
  } catch (error) {
    res.status(500).json({
      message: "Update blog error",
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

// summary
export const GetBlog_DashboardSummary = async (req, res) => {
  try {
    const blogs = await Blogs.find();

    const totalLikes = await Like.countDocuments();
    const totalViews = await View.countDocuments();
    const totalBlogs = await Blogs.countDocuments();
    console.log("Total likes : ", totalLikes);
    console.log("Total views : ", totalViews);
    console.log("Total blogs : ", totalBlogs);

    let avgLikes = 0;
    let avgViews = 0;

    if (totalBlogs > 0) {
      avgLikes = totalLikes / totalBlogs;
      avgViews = totalViews / totalBlogs;
    }

    avgLikes = Number(avgLikes.toFixed(2));
    avgViews = Number(avgViews.toFixed(2));

    console.log("AVG likes : ", avgLikes);
    console.log("AVG views : ", avgViews);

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
    console.log("Summary errror: ", error);
    res
      .status(500)
      .json({ message: "Get blog dashboard summary error:--", error });
  }
};
