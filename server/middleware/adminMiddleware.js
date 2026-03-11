import Users from "../Models/Users.js";

export const adminMiddleware = async (req, res, next) => {
  try {
    const user = await Users.findById(req.user._id);

    if (!user || user.isAdmin !== true) {
      return res.status(403).json({
        message: "Access denied. Admin only.",
      });
    }

    next();
  } catch (error) {
    res.status(500).json({ message: "Admin middleware error" });
  }
};
