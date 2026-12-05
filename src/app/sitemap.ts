import type { MetadataRoute } from "next"
import { projects } from "@/data/projects"
import { resume } from "@/data/resume"
import { site } from "@/data/site"

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "/",
    resume.href,
    ...projects.map(({ id }) => `/projects/${id}`),
  ].map((path) => ({ url: new URL(path, site.url).href }))
}
