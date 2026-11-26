import Blogs from "../../Models/Blogs.js";

export const getAllBlogsMedia = async (req, res) => {
  try {
    const blogs = await Blogs.find();
    if (!blogs) {
      return res
        .status(404)
        .json({ success: false, message: "Blogs does not exists." });
    }

    return res.status(200).json({
      success: true,
      message: "Successfully! Get all blogs media.",
      media: blogs,
    });
  } catch (error) {
    console.log("Get all blogs media error: ", error);
    return res
      .status(500)
      .json({ success: false, message: "Error while get all blogs media" });
  }
};

export const searchMediaByAdmin = async (req, res) => {
  try {
    const { q } = req.query;
    if (!q) {
      return res
        .status(400)
        .json({ success: false, message: "Search query required" });
    }

    const blogs = await Blogs.find({
      $or: [{ title: { $regex: q, $options: "i" } }],
    });

    if (!blogs) {
      return res
        .status(404)
        .json({ success: false, message: "Blogs does not exists." });
    }

    return res.status(200).json({
      success: true,
      message: "Successfully! searched blogs media.",
      media: blogs,
    });
  } catch (error) {
    console.log("search blogs media error: ", error);
    return res
      .status(500)
      .json({ success: false, message: "Error while search blogs media" });
  }
};
