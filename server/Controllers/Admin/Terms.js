import Terms from "../../Models/Terms.js";

export const addUpdateTerms = async (req, res) => {
  try {
    const { title, description, rules } = req.body;
    if (!title || !description || !rules)
      return res.status(400).json({ message: "All Fields are required!" });

    const terms = await Terms.findOneAndUpdate(
      {
        type: "Terms & Conditions",
      },
      {
        $set: { title, description, rules },
        $inc: { version: 1 },
      },
      { returnDocument: "after", upsert: true },
    );

    res.status(200).json({
      message: "Terms & Conditions saved successfully!",
      terms,
    });
  } catch (error) {
    res.status(500).json({ message: "Add Terms & Conditions Error:--", error });
  }
};

export const getTerms = async (req, res) => {
  try {
    const terms = await Terms.findOne();

    if (!terms)
      return res
        .status(400)
        .json({ message: "Terms & Conditions does not exists." });

    res.status(200).json({
      message: "Fetch Terms & Conditions successfully!",
      terms,
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Fetch Terms & Conditions Error:--", error });
  }
};
