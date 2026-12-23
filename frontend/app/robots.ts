import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const siteUrl = process.env.SITE_URL ?? "http://localhost:3000";

  return {
    rules: {
      // Tous les robots sont concernés
      userAgent: "*",
      // L'exploration du site est autorisée
      allow: "/",
    },
    // Indique l'emplacement du sitemap
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}