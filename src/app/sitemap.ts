import type { MetadataRoute } from "next";
import { getAllPostSlugs } from "@/lib/blog";
import { siteConfig } from "@/lib/site";

const PUBLIC_PATHS = [
  "/",
  "/for-individuals",
  "/for-providers",
  "/for-providers/requirements",
  "/for-providers/platform",
  "/for-providers/participation",
  "/for-providers/onboarding",
  "/for-navigators",
  "/for-organizations",
  "/for-organizations/platform",
  "/for-organizations/navigation",
  "/for-organizations/insights",
  "/for-organizations/implementation",
  "/for-organizations/access",
  "/for-organizations/health-systems",
  "/for-organizations/health-plans",
  "/for-organizations/employers",
  "/for-organizations/universities",
  "/for-organizations/government",
  "/for-organizations/community-health",
  "/for-organizations/rural-health",
  "/for-organizations/student-athletes",
  "/about",
  "/about/contact",
  "/download",
  "/download/patient",
  "/download/provider",
  "/blog",
  "/faqs",
  "/faqs/individuals",
  "/faqs/providers",
  "/faqs/providers/onboarding",
  "/faqs/care-navigators",
  "/faqs/organizations",
  "/faqs/account-access",
  "/faqs/privacy-security",
  "/osiris",
  "/the-porch",
  "/resources/crisis",
  "/terms",
  "/privacy-policy",
  "/notice-of-privacy-practices",
  "/cookie-policy",
  "/security-compliance",
  "/sms-consent",
  "/investors",
  "/investors/pitch-deck",
  "/investors/one-pager",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const staticEntries: MetadataRoute.Sitemap = PUBLIC_PATHS.map((path) => ({
    url: new URL(path, siteConfig.url).toString(),
    lastModified,
    changeFrequency: path === "/" || path === "/blog" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : path.startsWith("/blog") ? 0.8 : 0.7,
  }));

  const postEntries: MetadataRoute.Sitemap = getAllPostSlugs().map((slug) => ({
    url: new URL(`/blog/${slug}`, siteConfig.url).toString(),
    lastModified,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...staticEntries, ...postEntries];
}
