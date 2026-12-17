import type { APIRoute } from "astro";
import { projects, archivedProjects } from "../data/portfolio";

export const GET: APIRoute = ({ site }) => {
  const paths = ["/", "/projects/", "/places/", ...[...projects, ...archivedProjects].map((project) => `/projects/${project.slug}/`)];
  const urls = paths.map((path) => `<url><loc>${new URL(path, site)}</loc></url>`).join("\n");
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`, {
    headers: { "Content-Type": "application/xml; charset=utf-8" }
  });
};
