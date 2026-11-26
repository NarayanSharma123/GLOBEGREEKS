import Category from "../../Models/Categories.js";

export const AddCategoryByAdmin = async (req, res) => {
  try {
    const { name, isActive } = req.body;
    if (!name?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Category name is required.",
      });
    }

    const exist = await Category.findOne({
      name: { $regex: `^${name.trim()}$`, $options: "i" },
    });

    if (exist) {
      return res.status(409).json({
        success: false,
        message: "Category already exists!",
      });
    }

    const newCategory = new Category({
      name,
      isActive,
    });
    await newCategory.save();

    return res.status(200).json({
      success: true,
      message: "Categories added successfully.",
      category: newCategory,
    });
  } catch (error) {
    console.log("Error while add category: ", error);
    res.status(500).json({
      success: false,
      message: "Something went wrong, Error while add category.",
    });
  }
};

export const GetAllCategoriesByAdmin = async (req, res) => {
  try {
    const categories = await Category.find();
    if (!categories) {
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

    return res.status(200).json({
      success: true,
      message: "Categories found successfully.",
      categories: categoriesAgg,
    });
  } catch (error) {
    console.log("Error while get all categories: ", error);
    res.status(500).json({
      success: false,
      message: "Something went wrong, Error while get all categories.",
    });
  }
};

export const GetSingleCategoryByAdmin = async (req, res) => {
  try {
    const categoryId = req.params.categoryId;

    const category = await Category.findById(categoryId);
    if (!category) {
      return res
        .status(404)
        .json({ success: false, message: "Category was not found." });
    }

    return res.status(200).json({
      success: true,
      message: "This category found successfully.",
      category: category,
    });
  } catch (error) {
    console.log("Error while get this category: ", error);
    res.status(500).json({
      success: false,
      message: "Something went wrong, Error while get this category.",
    });
  }
};

export const UpdateCategoryByAdmin = async (req, res) => {
  try {
    const { name, isActive } = req.body;
    const categoryId = req.params.categoryId;

    if (!name?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Category name is required.",
      });
    }

    const exist = await Category.findById(categoryId);

    if (!exist) {
      return res.status(404).json({
        success: false,
        message: "Category not found!",
      });
    }

    const updateCategory = await Category.findByIdAndUpdate(
      categoryId,
      {
        name: name || exist.name,
        isActive: isActive ?? exist.isActive,
      },
      { returnDocument: "after" },
    );

    return res.status(200).json({
      success: true,
      message: "Category updated successfully.",
      category: updateCategory,
    });
  } catch (error) {
    console.log("Error while update this category: ", error);
    res.status(500).json({
      success: false,
      message: "Something went wrong, Error while update this category.",
    });
  }
};

export const DeleteCategoryByAdmin = async (req, res) => {
  try {
    const categoryId = req.params.categoryId;

    const exist = await Category.findById(categoryId);

    if (!exist) {
      return res.status(404).json({
        success: false,
        message: "Category not found!",
      });
    }

    const deleteCategory = await Category.findByIdAndDelete(categoryId);

    return res.status(200).json({
      success: true,
      message: "Category deleted successfully.",
      category: deleteCategory,
    });
  } catch (error) {
    console.log("Error while delete this category: ", error);
    res.status(500).json({
      success: false,
      message: "Something went wrong, Error while delete this category.",
    });
  }
};
