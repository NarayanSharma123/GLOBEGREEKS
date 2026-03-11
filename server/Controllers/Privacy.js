import Privacy from "../Models/Privacy.js";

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
