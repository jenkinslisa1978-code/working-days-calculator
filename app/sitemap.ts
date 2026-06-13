import type { MetadataRoute } from "next";
import { SUPPORTED_YEARS } from "@/lib/config";
import { MONTH_SLUGS } from "@/lib/format";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticPaths = [
    "",
    "/business-days-calculator",
    "/days-between-dates",
    "/add-working-days",
    "/bank-holidays",
    "/bank-holidays/scotland",
    "/bank-holidays/northern-ireland",
    "/guides",
    "/guides/uk-bank-holidays-explained",
    "/guides/calculating-business-days-for-contracts",
    "/guides/how-to-handle-bank-holidays-in-payroll",
    "/about",
    "/privacy",
    "/contact",
  ];

  const yearPaths = SUPPORTED_YEARS.flatMap((y) => [
    `/working-days-in-year/${y}`,
    `/bank-holidays/${y}`,
  ]);

  const monthPaths = SUPPORTED_YEARS.flatMap((y) =>
    MONTH_SLUGS.map((m) => `/working-days-in-month/${y}/${m}`),
  );

  const all = [...staticPaths, ...yearPaths, ...monthPaths];

  return all.map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : path.startsWith("/bank-holidays") || path.startsWith("/working-days-in-year") ? 0.8 : 0.6,
  }));
}
