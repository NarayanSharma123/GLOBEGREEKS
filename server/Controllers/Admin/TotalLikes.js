import Like from "../../Models/Like.js";

export const TotalLikes = async (req, res) => {
  try {
    const totalLikes = await Like.countDocuments();
    res.status(200).json({ totalLikes });
  } catch (error) {
    res.status(500).json({ message: "Fetch Total likes Error:--", error });
  }
};
