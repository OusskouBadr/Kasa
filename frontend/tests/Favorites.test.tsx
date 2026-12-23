import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { render, screen, cleanup, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import FavoriteButton from "@/components/favorites/FavoriteButton";
import { FavoritesProvider } from "@/context/FavoritesContext";
import {
  updateAccountFavorite,
  type AccountFavorites,
} from "@/lib/favorites";

vi.mock("next/image", () => ({
  default: () => null,
}));

vi.mock("@/lib/favorites", () => ({
  updateAccountFavorite: vi.fn(),
}));

function renderFavoriteButton(account?: AccountFavorites) {
  return render(
    <FavoritesProvider account={account}>
      <FavoriteButton id="123" title="Appartement cosy" />
    </FavoritesProvider>
  );
}

describe("Gestion des favoris", () => {
  beforeEach(() => {
    localStorage.clear();

    vi.mocked(updateAccountFavorite)
      .mockReset()
      .mockResolvedValue({});
  });

  afterEach(() => {
    cleanup();
  });

  // Tests pour les visiteurs non connectés.

  it("ajoute un logement aux favoris", async () => {
    renderFavoriteButton();

    const button = screen.getByRole("button");

    await userEvent.click(button);

    expect(button).toHaveAttribute("aria-pressed", "true");
    expect(localStorage.getItem("favorites")).toBe('["123"]');
  });

  it("retire un logement des favoris", async () => {
    renderFavoriteButton();

    const button = screen.getByRole("button");

    await userEvent.click(button);
    await userEvent.click(button);

    expect(button).toHaveAttribute("aria-pressed", "false");
    expect(localStorage.getItem("favorites")).toBe("[]");
  });

  it("conserve les favoris après le remontage du composant", async () => {
    const { unmount } = renderFavoriteButton();

    await userEvent.click(screen.getByRole("button"));

    unmount();
    renderFavoriteButton();

    expect(screen.getByRole("button")).toHaveAttribute(
      "aria-pressed",
      "true"
    );
  });

  // Tests pour les utilisateurs connectés.

  it("affiche les favoris du compte plutôt que les favoris locaux", () => {
    localStorage.setItem("favorites", '["456"]');

    renderFavoriteButton({
      userId: 1,
      favorites: ["123"],
    });

    expect(screen.getByRole("button")).toHaveAttribute(
      "aria-pressed",
      "true"
    );

    expect(localStorage.getItem("favorites")).toBe('["456"]');
  });

  it("ajoute un favori au compte via l'API", async () => {
    renderFavoriteButton({
      userId: 1,
      favorites: [],
    });

    const button = screen.getByRole("button");

    await userEvent.click(button);

    expect(updateAccountFavorite).toHaveBeenCalledWith(
      "123",
      true,
      1
    );

    await waitFor(() => {
      expect(button).toHaveAttribute("aria-pressed", "true");
    });

    expect(localStorage.getItem("favorites")).toBeNull();
  });

  it("retire un favori du compte via l'API", async () => {
    renderFavoriteButton({
      userId: 1,
      favorites: ["123"],
    });

    const button = screen.getByRole("button");

    await userEvent.click(button);

    expect(updateAccountFavorite).toHaveBeenCalledWith(
      "123",
      false,
      1
    );

    await waitFor(() => {
      expect(button).toHaveAttribute("aria-pressed", "false");
    });
  });

  it("conserve l'état du favori en cas d'erreur API", async () => {
    vi.mocked(updateAccountFavorite).mockResolvedValueOnce({
      error: "Impossible de modifier ce favori.",
    });

    renderFavoriteButton({
      userId: 1,
      favorites: [],
    });

    const button = screen.getByRole("button");

    await userEvent.click(button);

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Impossible de modifier ce favori."
    );

    expect(button).toHaveAttribute("aria-pressed", "false");
  });
});