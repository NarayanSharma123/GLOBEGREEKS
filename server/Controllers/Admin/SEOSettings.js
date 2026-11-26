import SEOSetting from "../../Models/SEOSettings.js";

export const getSEOSettings = async (req, res) => {
  try {
    const settings = await SEOSetting.findOne();
    if (!settings) {
      return res.status(404).json({
        success: false,
        message: "SEO settings not found.",
        settings: settings || null,
      });
    }

    return res.status(200).json({
      success: true,
      message: "SEO settings fetched successfully.",
      settings: settings || null,
    });
  } catch (error) {
    console.log("Error while get SEO settings: ", error);
    return res
      .status(500)
      .json({ success: false, message: "Error while get SEO settings" });
  }
};

export const updateSEOSettings = async (req, res) => {
  try {
    const {
      websiteName,
      title,
      description,
      keywords,
      websiteUrl,
      defaultAuthor,
    } = req.body;
    if (!websiteName || !title || !description || !websiteUrl) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required SEO fields.",
      });
    }

    let imageUrl;
    if (req.file) {
      imageUrl = req?.file?.path;
    } else {
      imageUrl = req?.body?.defaultSeoImage;
    }

    if (title.length > 100) {
      return res.status(400).json({
        success: false,
        message: "Title cannot exceed 100 characters.",
      });
    }

    if (description.length > 1100) {
      return res.status(400).json({
        success: false,
        message: "Description cannot exceed 200 characters.",
      });
    }

    const parsedKeywords = keywords ? JSON.parse(keywords) : [];

    const settings = await SEOSetting.findOneAndUpdate(
      {},
      {
        $set: {
          websiteName,
          title,
          description,
          keywords: parsedKeywords,
          websiteUrl,
          defaultAuthor,
          defaultSeoImage: imageUrl,
        },
      },
      {
        returnDocument: "after",
        upsert: true,
        runValidators: true,
        setDefaultsOnInsert: true,
      },
    );

    return res.status(200).json({
      success: true,
      message: "SEO settings saved successfully.",
      settings,
    });
  } catch (error) {
    console.log("Error while update SEO settings: ", error);
    console.log(error.response?.data);
    return res
      .status(500)
      .json({ success: false, message: "Error while update SEO settings" });
  }
};
