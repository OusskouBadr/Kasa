"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type {
  AuthState,
  LoginData,
  RegisterData,
  AuthResponse,
} from "@/types/auth";

// Envoie les informations au backend et enregistre le JWT.
async function authenticate(
  endpoint: "login" | "register",
  data: LoginData | RegisterData
): Promise<AuthState> {
  try {
    const response = await fetch(
      `${process.env.AUTH_URL}/${endpoint}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      }
    );

    if (!response.ok) {
      if (response.status === 401) {
        return { error: "Adresse email ou mot de passe incorrect." };
      }

      if (response.status === 409) {
        return { error: "Cette adresse email est déjà utilisée." };
      }

      return { error: "Impossible de poursuivre l'authentification." };
    }

    const { token }: AuthResponse = await response.json();

    if (typeof token !== "string" || !token) {
      return { error: "Le serveur n'a pas retourné de token valide." };
    }

    const cookieStore = await cookies();

    cookieStore.set("kasa_token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
  } catch {
    return { error: "Impossible de contacter le serveur." };
  }

  redirect("/");
}

// Connexion d'un utilisateur existant.
export async function login(
  _state: AuthState,
  formData: FormData
): Promise<AuthState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    return { error: "Veuillez remplir tous les champs." };
  }

  return authenticate("login", { email, password });
}

// Supprime le cookie JWT pour déconnecter l'utilisateur.
export async function logout() {
  const cookieStore = await cookies();

  cookieStore.delete("kasa_token");

  redirect("/connexion");
}

// Création d'un nouveau compte.
export async function register(
  _state: AuthState,
  formData: FormData
): Promise<AuthState> {
  const firstName = String(formData.get("firstName") ?? "").trim();
  const lastName = String(formData.get("lastName") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!firstName || !lastName || !email || !password) {
    return { error: "Veuillez remplir tous les champs." };
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { error: "Adresse email invalide." };
  }

  if (password.length < 6) {
    return { error: "Le mot de passe doit contenir au moins 6 caractères." };
  }

  if (!formData.has("terms")) {
    return { error: "Veuillez accepter les conditions générales." };
  }

  return authenticate("register", {
    name: `${firstName} ${lastName}`,
    email,
    password,
  });
}

// Permet à un client de devenir propriétaire.
export async function becomeOwner(): Promise<AuthState> {
  const cookieStore = await cookies();
  const token = cookieStore.get("kasa_token")?.value;

  if (!token) redirect("/connexion");

  try {
    const response = await fetch(
      `${process.env.AUTH_URL}/become-owner`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (!response.ok) {
      return { error: "Impossible de devenir propriétaire." };
    }

    const { token: newToken }: AuthResponse = await response.json();

    if (!newToken) {
      return { error: "Le nouveau token est invalide." };
    }

    cookieStore.set("kasa_token", newToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
  } catch {
    return { error: "Impossible de contacter le serveur." };
  }

  redirect("/logement/ajouter");
}