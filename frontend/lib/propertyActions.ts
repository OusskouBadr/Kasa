"use server";

import { cookies } from "next/headers";
import { getSession } from "@/lib/session";
import { revalidatePath } from "next/cache";

type CreatePropertyData = {
  title: string;
  description: string;
  location: string;
  price_per_night: number;
  cover: string;
  pictures: string[];
  equipments: string[];
  tags: string[];
  hostName: string;
  hostPicture?: string;
};

// Envoie une image au backend et récupère son chemin.
export async function uploadPropertyImage(file: File) {
  const token = (await cookies()).get("kasa_token")?.value;

  if (!token) {
    throw new Error("Veuillez vous reconnecter.");
  }

  if (file.size === 0 || file.size > 3 * 1024 * 1024) {
    throw new Error("Image invalide ou supérieure à 3 Mo.");
  }

  // types d'images autorisé 
  const allowedTypes = [
    "image/jpeg",
    "image/png",
    "image/webp",
    "image/gif",
  ];

  if (!allowedTypes.includes(file.type)) {
    throw new Error("Format d'image non autorisé.");
  }

  const formData = new FormData();
  formData.append("file", file);

  const response = await fetch(
    `${process.env.API_URL}/uploads/image`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    }
  );

  if (!response.ok) {
    throw new Error("Impossible d'envoyer l'image.");
  }

  const data = await response.json();

  return data.url as string;
}

// Enregistre le nouveau logement.
export async function createProperty(data: CreatePropertyData) {
  const token = (await cookies()).get("kasa_token")?.value;
  const user = await getSession();

  if (!token || !user) {
    throw new Error("Veuillez vous reconnecter.");
  }

  if (user.role !== "owner" && user.role !== "admin") {
    throw new Error("Permission insuffisante.");
  }

  const headers = {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  };

  const hostResponse = await fetch(
    `${process.env.API_URL}/users/${user.id}`,
    {
      method: "PATCH",
      headers,
      body: JSON.stringify({
        name: data.hostName,
        ...(data.hostPicture && { picture: data.hostPicture }),
      }),
    }
  );

  if (!hostResponse.ok) {
    throw new Error("Impossible d'enregistrer l'hôte.");
  }

  const response = await fetch(
    `${process.env.API_URL}/properties`,
    {
      method: "POST",
      headers,
      body: JSON.stringify({
        title: data.title,
        description: data.description,
        location: data.location,
        price_per_night: data.price_per_night,
        cover: data.cover,
        pictures: data.pictures,
        equipments: data.equipments,
        tags: data.tags,
      }),
    }
  );

  if (!response.ok) {
    throw new Error("Impossible de créer le logement.");
  }

  const property = await response.json();

  revalidatePath("/");

  return property.slug as string;
}

