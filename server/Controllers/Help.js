import Help from "../Models/Help.js";

export const getHelp = async (req, res) => {
  try {
    const help = await Help.findOne();

    if (!help)
      return res.status(400).json({ message: "Help Center does not exists." });

    res.status(200).json({
      message: "Fetch Help Center successfully!",
      help,
    });
  } catch (error) {
    res.status(500).json({ message: "Fetch Help Center Error:--", error });
  }
};
