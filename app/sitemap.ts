import type { MetadataRoute } from "next";
import { PROJECTS } from "@/constants/projects";
import { SITE_URL } from "@/constants/site";

export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/projects", "/about", "/contact"].map((p) => ({ url: `${SITE_URL}${p}` }));
  const cases = PROJECTS.map((p) => ({ url: `${SITE_URL}/projects/${p.slug}` }));
  return [...pages, ...cases];
}
