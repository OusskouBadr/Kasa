import "server-only";

import { cookies } from "next/headers";
import type { AuthUser } from "@/types/auth";

// Vérifie la session auprès du backend.
export async function getSession(): Promise<Omit<AuthUser, "picture"> | null> {
  const token = (await cookies()).get("kasa_token")?.value;

  if (!token) return null;

  const response = await fetch(`${process.env.AUTH_URL}/me`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    cache: "no-store",
  });

  if (response.status === 401) return null;

  if (!response.ok) {
    throw new Error(`Erreur de session : ${response.status}`);
  }

  return response.json();
}