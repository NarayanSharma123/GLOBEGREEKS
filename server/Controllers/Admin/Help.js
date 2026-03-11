import Help from "../../Models/Help.js";

export const addUpdateHelpCenter = async (req, res) => {
  try {
    const { title, description, rules } = req.body;
    if (!title || !description || !rules)
      return res.status(400).json({ message: "All Fields are required!" });

    const help = await Help.findOneAndUpdate(
      {
        type: "Help Center",
      },
      {
        $set: { title, description, rules },
        $inc: { version: 1 },
      },
      { returnDocument: "after", upsert: true },
    );

    res.status(200).json({
      message: "Help Center saved successfully!",
      help,
    });
  } catch (error) {
    res.status(500).json({ message: "Add Help Center Error:--", error });
  }
};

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
