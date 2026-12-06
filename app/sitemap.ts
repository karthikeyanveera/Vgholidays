import { MetadataRoute } from "next";
import { getPublishedPackageSlugs } from "@/lib/packages-db";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://www.vgholiday.in";

  const staticRoutes = [
    "",
    "/destinations",
    "/packages",
    "/group-tours",
    "/about",
    "/contact",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  const slugs = await getPublishedPackageSlugs();
  const packageRoutes = slugs.map((pkg) => ({
    url: `${baseUrl}/packages/${pkg.slug}`,
    lastModified: pkg.updatedAt,
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  return [...staticRoutes, ...packageRoutes];
}
