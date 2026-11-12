import { MetadataRoute } from "next";
import { packages } from "@/data/packages";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://vgholidays.in";

  const staticRoutes = [
    "",
    "/destinations",
    "/packages",
    "/about",
    "/contact",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  const packageRoutes = packages.map((pkg) => ({
    url: `${baseUrl}/packages/${pkg.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  return [...staticRoutes, ...packageRoutes];
}

