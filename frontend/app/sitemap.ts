import type { MetadataRoute } from "next";
import { getProperties } from "@/lib/properties";

// Demande à Next.js de générer le sitemap dynamiquement lors de sa consultation
export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = process.env.SITE_URL ?? "http://localhost:3000";
  // Récup les properties depuis l'api Express
  const properties = await getProperties();

  return [
    {
      url: siteUrl,
    },
    {
      url: `${siteUrl}/a-propos`,
    },
    // Parcours les logements pour transformer chacun d'entre eux en une URL
    ...properties.map((property) => ({
      url: `${siteUrl}/logement/${property.slug}`,
    })),
  ];
}