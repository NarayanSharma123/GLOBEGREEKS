import Robots from "../../Models/Robots.js";

const FRONTEND_URL = process.env.FRONTEND_URL?.replace(/\/+$/, "");

// Default Robots Rules
const DEFAULT_RULES = `User-agent: *
Allow: /

Disallow: /admin/
Disallow: /profile/
Disallow: /search`;

// Remove Sitemap directives from editable rules.
// Sitemap URL will always be generated dynamically.
const cleanRules = (rules) => {
  return String(rules)
    .split(/\r?\n/)
    .filter((line) => !/^\s*Sitemap\s*:/i.test(line))
    .join("\n")
    .trim();
};

// Generate Public Robots.txt
const buildRobotsTxt = async () => {
  let robots = await Robots.findOne({ key: "default" }).lean();

  const rules = cleanRules(robots?.rules || DEFAULT_RULES);

  const sitemapUrl = FRONTEND_URL ? `${FRONTEND_URL}/sitemap.xml` : null;

  const content = [
    rules,
    "",
    ...(sitemapUrl ? [`Sitemap: ${sitemapUrl}`] : []),
  ].join("\n");

  return {
    content,
    rules,
    sitemapUrl,
    updatedAt: robots?.updatedAt || null,
  };
};

// Public API - GET /robots.txt
export const GetRobotsTxt = async (req, res) => {
  try {
    console.log("ROBOTS: Public robots.txt requested");

    const robots = await buildRobotsTxt();

    res.set("Content-Type", "text/plain; charset=utf-8");
    res.set("Cache-Control", "no-cache, no-store, must-revalidate");

    return res.status(200).send(robots.content);
  } catch (error) {
    console.error("Robots.txt Generation Error:", error);

    return res.status(500).send("Unable to generate robots.txt");
  }
};

// Admin API - GET /api/admin/robots
export const GetRobotsSettings = async (req, res) => {
  try {
    console.log("ROBOTS: Admin settings requested");

    let robots = await Robots.findOne({ key: "default" });

    // Create default configuration on first request
    if (!robots) {
      robots = await Robots.create({
        key: "default",
        rules: DEFAULT_RULES,
      });

      console.log("ROBOTS: Default configuration created");
    }

    return res.status(200).json({
      success: true,
      message: "Robots settings fetched successfully",
      rules: cleanRules(robots.rules),
      sitemapUrl: FRONTEND_URL ? `${FRONTEND_URL}/sitemap.xml` : null,
      updatedAt: robots.updatedAt,
    });
  } catch (error) {
    console.error("Get Robots Settings Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch robots settings",
    });
  }
};

// Admin API - PUT /api/admin/robots
export const UpdateRobotsSettings = async (req, res) => {
  try {
    console.log("ROBOTS: Update request received");
    console.log("ROBOTS: Request body:", req.body);

    const { rules } = req.body;

    if (typeof rules !== "string" || !rules.trim()) {
      return res.status(400).json({
        success: false,
        message: "Robots rules are required",
      });
    }

    if (rules.length > 20000) {
      return res.status(400).json({
        success: false,
        message: "Robots rules cannot exceed 20000 characters",
      });
    }

    const cleanedRules = cleanRules(rules);

    if (!cleanedRules) {
      return res.status(400).json({
        success: false,
        message: "Please enter valid robots rules",
      });
    }

    const robots = await Robots.findOneAndUpdate(
      { key: "default" },
      {
        $set: {
          rules: cleanedRules,
        },
        $setOnInsert: {
          key: "default",
        },
      },
      {
        new: true,
        upsert: true,
        runValidators: true,
        setDefaultsOnInsert: true,
      },
    );

    console.log("ROBOTS: Configuration updated successfully");
    console.log("ROBOTS: Updated at:", robots.updatedAt);

    return res.status(200).json({
      success: true,
      message: "Robots.txt settings updated successfully",
      rules: cleanRules(robots.rules),
      sitemapUrl: FRONTEND_URL ? `${FRONTEND_URL}/sitemap.xml` : null,
      updatedAt: robots.updatedAt,
    });
  } catch (error) {
    console.error("Update Robots Settings Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to update robots settings",
    });
  }
};
