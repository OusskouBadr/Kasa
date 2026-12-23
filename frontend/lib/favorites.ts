"use server";

import { cookies } from "next/headers";
import type { Property } from "@/types/property";

export type AccountFavorites = {
  userId: number | null;
  favorites: string[];
  error?: string;
};

// Récupère l'identifiant contenu dans le JWT.
// La validation du token reste effectuée par le backend.
function getUserId(token: string): number | null {
  try {
    const payload = JSON.parse(
      Buffer.from(token.split(".")[1], "base64url").toString("utf8")
    );

    return Number.isInteger(payload.id) && payload.id > 0
      ? payload.id
      : null;
  } catch {
    return null;
  }
}

// Récupère les favoris enregistrés dans le compte utilisateur.
export async function getAccountFavorites(): Promise<AccountFavorites | null> {
  const token = (await cookies()).get("kasa_token")?.value;

  if (!token) return null;

  const userId = getUserId(token);

  if (!userId) {
    return {
      userId: null,
      favorites: [],
      error: "Votre session est invalide.",
    };
  }

  try {
    const response = await fetch(
      `${process.env.API_URL}/users/${userId}/favorites`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        cache: "no-store",
      }
    );

    if (!response.ok) {
      throw new Error();
    }

    const properties: Property[] = await response.json();

    return {
      userId,
      favorites: properties.map((property) => property.id),
    };
  } catch {
    return {
      userId,
      favorites: [],
      error: "Impossible de récupérer vos favoris.",
    };
  }
}

// Ajoute ou supprime un favori dans la base de données.
export async function updateAccountFavorite(
  id: string,
  shouldAdd: boolean,
  userId: number
): Promise<{ error?: string }> {
  const token = (await cookies()).get("kasa_token")?.value;

  if (!token || getUserId(token) !== userId) {
    return { error: "Veuillez vous reconnecter." };
  }

  try {
    const response = await fetch(
      `${process.env.API_URL}/properties/${encodeURIComponent(id)}/favorite`,
      {
        method: shouldAdd ? "POST" : "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (response.status === 401) {
      return { error: "Votre session a expiré." };
    }

    if (!response.ok) {
      return { error: "Impossible de modifier ce favori." };
    }

    return {};
  } catch {
    return { error: "Impossible de contacter le serveur." };
  }
}