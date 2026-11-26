import Category from "../Models/Categories.js";

export const GetAllCategories = async (req, res) => {
  try {
    const categories = await Category.find();
    if (!categories || categories.length === 0) {
      return res
        .status(404)
        .json({ success: false, message: "Categories not found." });
    }

    const categoriesAgg = await Category.aggregate([
      {
        $lookup: {
          from: "blogs",
          localField: "name",
          foreignField: "category",
          as: "blogs",
        },
      },
      {
        $project: {
          name: 1,
          isActive: 1,
          createdAt: 1,
          updatedAt: 1,
          postCount: { $size: "$blogs" },
        },
      },
      {
        $sort: { createdAt: -1 },
      },
    ]);

    res.status(200).json({
      success: true,
      message: "Categories fetched successfully.",
      categories: categoriesAgg,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Something went wrong, Unable to get all categories.",
    });
  }
};
