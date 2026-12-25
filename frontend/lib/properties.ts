import { Property, PropertyDetail } from "@/types/property";

// Transforme les chemins des images uploadées en URL accessibles.
function imageUrl(url: string): string {
  return url.startsWith("/uploads/")
    ? new URL(url, process.env.API_URL).toString()
    : url;
}

export async function getProperties(): Promise<Property[]> {
  const response = await fetch(`${process.env.API_URL}/properties`);

  if (!response.ok) {
    throw new Error("Impossible de récupérer les logements");
  }

  const properties: Property[] = await response.json();

  return properties.map((property) => ({
    ...property,
    cover: property.cover ? imageUrl(property.cover) : "",
  }));
}

export async function getPropertyBySlug(
  slug: string
): Promise<PropertyDetail | null> {
  const properties = await getProperties();
  const property = properties.find((item) => item.slug === slug);

  if (!property) return null;

  const response = await fetch(
    `${process.env.API_URL}/properties/${property.id}`
  );

  if (response.status === 404) return null;

  if (!response.ok) {
    throw new Error("Impossible de récupérer le logement");
  }

  const detail: PropertyDetail = await response.json();

  return {
    ...detail,
    cover: detail.cover ? imageUrl(detail.cover) : "",
    pictures: detail.pictures.map(imageUrl),
    host: detail.host
      ? {
          ...detail.host,
          picture: detail.host.picture
            ? imageUrl(detail.host.picture)
            : null,
        }
      : undefined,
  };
}