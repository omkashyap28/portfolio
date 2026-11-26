import type { MetadataRoute } from "next"

const BASE_URL =
  process.env.NODE_ENV === "development"
    ? "http://localhost:3000"
    : "https://omkashyap.vercel.app"

const PROJECT_IMAGES = [
  `${BASE_URL}/projects/code-snippets.webp`,
  `${BASE_URL}/projects/shoppy-cart.webp`,
  `${BASE_URL}/projects/iics.webp`,
  `${BASE_URL}/projects/react-pings.webp`,
]

const routes: {
  path: string
  priority: number
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"]
  images?: string[]
}[] = [
  {
    path: "",
    priority: 1,
    changeFrequency: "weekly",
    images: PROJECT_IMAGES,
  },
  {
    path: "/projects",
    priority: 0.9,
    changeFrequency: "monthly",
    images: PROJECT_IMAGES,
  },
  {
    path: "/contact",
    priority: 0.8,
    changeFrequency: "yearly",
  },
  {
    path: "/system-design",
    priority: 0.8,
    changeFrequency: "monthly",
  },
  {
    path: "/roadmaps",
    priority: 0.8,
    changeFrequency: "monthly",
  },
  {
    path: "/free-resources",
    priority: 0.8,
    changeFrequency: "monthly",
  },
  {
    path: "/setup",
    priority: 0.8,
    changeFrequency: "monthly",
  },
]

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map(({ path, ...route }) => ({
    url: `${BASE_URL}${path}`,
    ...route,
  }))
}
