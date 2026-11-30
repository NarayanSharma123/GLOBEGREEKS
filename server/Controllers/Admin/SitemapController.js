import Blogs from "../../Models/Blogs.js";

const FRONTEND_URL = process.env.FRONTEND_URL?.replace(/\/+$/, "");

const staticPages = [
  "/",
  "/blogs",
  "/about",
  "/contact",
  "/privacy-policy",
  "/terms-conditions",
  "/help-center",
];

const escapeXML = (value) => {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
};

const buildSitemap = async () => {
  if (!FRONTEND_URL) {
    throw new Error("FRONTEND_URL is not configured");
  }

  const blogs = await Blogs.find({
    slug: {
      $type: "string",
      $nin: ["", null],
    },
  })
    .select("slug updatedAt")
    .lean();

  const urls = [];

  staticPages.forEach((page) => {
    urls.push({
      loc: new URL(page, FRONTEND_URL).href,
      lastmod: null,
    });
  });

  blogs.forEach((blog) => {
    if (!blog.slug) return;

    urls.push({
      loc: new URL(`/blogs/${encodeURIComponent(blog.slug)}`, FRONTEND_URL)
        .href,

      lastmod: blog.updatedAt
        ? new Date(blog.updatedAt).toISOString().split("T")[0]
        : null,
    });
  });

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (item) => `
  <url>
    <loc>${escapeXML(item.loc)}</loc>
    ${item.lastmod ? `<lastmod>${item.lastmod}</lastmod>` : ""}
  </url>`,
  )
  .join("")}
</urlset>`;

  return {
    xml,
    totalUrls: urls.length,
    blogUrls: blogs.length,
    staticUrls: staticPages.length,
  };
};

export const GetSitemap = async (req, res) => {
  try {
    const sitemap = await buildSitemap();

    res.set("Content-Type", "application/xml; charset=utf-8");
    res.set("Cache-Control", "public, max-age=300");

    return res.status(200).send(sitemap.xml);
  } catch (error) {
    console.error("Sitemap Generation Error:", error);

    return res.status(500).send("Unable to generate sitemap");
  }
};

export const GetSitemapStats = async (req, res) => {
  try {
    const sitemap = await buildSitemap();

    return res.status(200).json({
      success: true,
      message: "Sitemap statistics fetched successfully",

      sitemapUrl: new URL("/sitemap.xml", FRONTEND_URL).href,

      totalUrls: sitemap.totalUrls,
      blogUrls: sitemap.blogUrls,
      staticUrls: sitemap.staticUrls,

      status: "Available",

      checkedAt: new Date(),
    });
  } catch (error) {
    console.error("Sitemap Stats Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch sitemap statistics",
    });
  }
};
