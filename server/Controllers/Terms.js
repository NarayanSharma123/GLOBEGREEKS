import Terms from "../Models/Terms.js";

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
