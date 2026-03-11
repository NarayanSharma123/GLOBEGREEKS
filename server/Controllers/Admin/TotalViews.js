import View from "../../Models/View.js";

export const TotalViews = async (req, res) => {
  try {
    const totalViews = await View.countDocuments();
    res.status(200).json({ totalViews });
  } catch (error) {
    res.status(500).json({ message: "Total Views Error:--", error });
  }
};
