import { Property, PropertyDetail } from "@/types/property";

export async function getProperties(): Promise<Property[]> {
  const response = await fetch(`${process.env.API_URL}/properties`);

  if (!response.ok) {
    throw new Error("Impossible de récupérer les logements");
  }

  return response.json();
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

  return response.json();
}