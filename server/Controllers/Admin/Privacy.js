import Privacy from "../../Models/Privacy.js";

export const addUpdatePrivacyPolicy = async (req, res) => {
  try {
    const { title, description, rules } = req.body;
    if (!title || !description || !rules)
      return res.status(400).json({ message: "All Fields are required!" });

    const policy = await Privacy.findOneAndUpdate(
      {
        type: "privacy_policy",
      },
      {
        $set: { title, description, rules }, 
        $inc: { version: 1 },
      },
      { returnDocument: "after", upsert: true },
    );

    res.status(200).json({
      message: "Privacy policy saved successfully!",
      policy,
    });
  } catch (error) {
    res.status(500).json({ message: "Add Privacy Policy Error:--", error });
  }
};

export const getPrivacyPolicy = async (req, res) => {
  try {
    const policy = await Privacy.findOne();

    if (!policy)
      return res
        .status(400)
        .json({ message: "Privacy Policy does not exists." });

    res.status(200).json({
      message: "Fetch Privacy policy successfully!",
      policy,
    });
  } catch (error) {
    res.status(500).json({ message: "Fetch Privacy Policy Error:--", error });
  }
};
 