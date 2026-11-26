import Comment from "../Models/Comments.js";

export const addComment = async (req, res) => {
  try {
    const userId = req.user._id;
    const blogId = req.params.id;
    const { comment } = req.body;

    console.log("comment ", comment);

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Please log in to your account before adding a comment.",
      });
    }
    if (!blogId) {
      return res.status(401).json({
        success: false,
        message: "Blog not found.",
      });
    }
    if (!comment) {
      return res.status(400).json({
        success: false,
        message: "Please enter a comment before submitting your review.",
      });
    }

    const CommentsCount = await Comment.countDocuments({ blogId });

    const newComment = new Comment({
      userId,
      blogId,
      comment,
    });

    await newComment.save();

    return res.status(201).json({
      success: true,
      message: "Comment added successfully.",
      comments: newComment,
      CommentsCount,
    });
  } catch (error) {
    console.log("Comment error:-- ", error);
    return res.status(500).json({
      success: false,
      message: "Something went wrong, Can't add comment.",
    });
  }
};

export const getAllComments = async (req, res) => {
  try {
    const blogId = req.params.id;

    const existingComments = await Comment.find({ blogId })
      .populate("userId")
      .populate("blogId");

    if (!existingComments || existingComments.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No comments found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Comment fetched successfully.",
      comments: existingComments,
      CommentsCount: existingComments.length,
    });
  } catch (error) {
    console.log("Get Comment error:-- ", error);
    return res.status(500).json({
      success: false,
      message: "Something went wrong, Can't get all comments.",
    });
  }
};
