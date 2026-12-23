import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { login, register, logout } from "@/lib/auth";

const { setCookie, deleteCookie, redirect } = vi.hoisted(() => ({
  setCookie: vi.fn(),
  deleteCookie: vi.fn(),
  redirect: vi.fn((path: string) => {
    throw new Error(`NEXT_REDIRECT:${path}`);
  }),
}));

vi.mock("next/headers", () => ({
  cookies: async () => ({
    set: setCookie,
    delete: deleteCookie,
  }),
}));

vi.mock("next/navigation", () => ({
  redirect,
}));

const fetchMock = vi.fn();

describe("Authentification", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    fetchMock.mockReset();

    vi.stubGlobal("fetch", fetchMock);
    vi.stubEnv("AUTH_URL", "http://localhost:8000/auth");
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
  });

  it("connecte un utilisateur et enregistre son JWT", async () => {
    fetchMock.mockResolvedValue(
      new Response(JSON.stringify({ token: "test-token" }), {
        status: 200,
      })
    );

    const formData = new FormData();

    formData.set("email", "test@example.com");
    formData.set("password", "password123");

    await expect(
      login({ error: "" }, formData)
    ).rejects.toThrow("NEXT_REDIRECT:/");

    expect(setCookie).toHaveBeenCalledWith(
      "kasa_token",
      "test-token",
      expect.objectContaining({
        httpOnly: true,
        sameSite: "lax",
      })
    );

    expect(redirect).toHaveBeenCalledWith("/");
  });

  it("refuse des identifiants incorrects", async () => {
    fetchMock.mockResolvedValue(
      new Response(null, { status: 401 })
    );

    const formData = new FormData();

    formData.set("email", "test@example.com");
    formData.set("password", "incorrect");

    const result = await login({ error: "" }, formData);

    expect(result.error).toBe(
      "Adresse email ou mot de passe incorrect."
    );

    expect(setCookie).not.toHaveBeenCalled();
  });

  it("refuse un formulaire de connexion vide", async () => {
    const result = await login(
      { error: "" },
      new FormData()
    );

    expect(result.error).toBe(
      "Veuillez remplir tous les champs."
    );

    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("inscrit un nouvel utilisateur", async () => {
    fetchMock.mockResolvedValue(
      new Response(JSON.stringify({ token: "test-token" }), {
        status: 201,
      })
    );

    const formData = new FormData();

    formData.set("firstName", "Jean");
    formData.set("lastName", "Dupont");
    formData.set("email", "jean@example.com");
    formData.set("password", "password123");
    formData.set("terms", "on");

    await expect(
      register({ error: "" }, formData)
    ).rejects.toThrow("NEXT_REDIRECT:/");

    expect(fetchMock).toHaveBeenCalledWith(
      "http://localhost:8000/auth/register",
      expect.objectContaining({
        method: "POST",
        body: JSON.stringify({
          name: "Jean Dupont",
          email: "jean@example.com",
          password: "password123",
        }),
      })
    );

    expect(setCookie).toHaveBeenCalled();
  });

  it("refuse un mot de passe trop court", async () => {
    const formData = new FormData();

    formData.set("firstName", "Jean");
    formData.set("lastName", "Dupont");
    formData.set("email", "jean@example.com");
    formData.set("password", "123");
    formData.set("terms", "on");

    const result = await register({ error: "" }, formData);

    expect(result.error).toBe(
      "Le mot de passe doit contenir au moins 6 caractères."
    );

    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("supprime le cookie lors de la déconnexion", async () => {
    await expect(logout()).rejects.toThrow(
      "NEXT_REDIRECT:/connexion"
    );

    expect(deleteCookie).toHaveBeenCalledWith("kasa_token");
  });
});