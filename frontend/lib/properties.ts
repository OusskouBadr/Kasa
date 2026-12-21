import { Property } from "@/types/property";

export async function getProperties(): Promise<Property[]> {
  const response = await fetch(`${process.env.API_URL}/properties`);

  if (!response.ok) {
    throw new Error("Impossible de récupérer les logements");
  }

  return response.json();
}