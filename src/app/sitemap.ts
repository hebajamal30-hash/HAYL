import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
export default function sitemap(): MetadataRoute.Sitemap { const base = "https://hayl.example"; return ["", "/about", "/services", "/work", "/contact", ...projects.map((p) => `/work/${p.slug}`)].map((path) => ({ url: `${base}${path}`, changeFrequency: path.startsWith("/work") ? "monthly" : "yearly" })); }
