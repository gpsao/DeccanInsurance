import type { MetadataRoute } from "next";
import { COMPANY_CONFIG } from "@/config/company";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/corporate-insurance",
    "/personal-insurance",
    "/reinsurance-advisory",
    "/claims-support",
    "/quote",
    "/about",
    "/contact",
    "/compliance",
    "/irdai-disclosures",
    "/privacy-policy",
    "/grievance-redressal",
    "/terms-of-use",
    "/cookie-policy",
    "/disclaimer",
    "/site-directory",
  ];

  const now = new Date();
  return routes.map((route) => ({
    url: `${COMPANY_CONFIG.websiteUrl}${route}`,
    lastModified: now,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : route === "/quote" ? 0.9 : 0.8,
  }));
}
