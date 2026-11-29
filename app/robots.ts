import type { MetadataRoute } from "next"

const BASE_URL =
  process.env.NODE_ENV === "development"
    ? "http://localhost:3000"
    : "https://omkashyap.vercel.app"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/contact", "/resume", "/admin/"],
    },
    sitemap: `${BASE_URL}/sitemap.xml`,
  }
}
