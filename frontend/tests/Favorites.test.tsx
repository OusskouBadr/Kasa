import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import FavoriteButton from "@/components/favorites/FavoriteButton";
import { FavoritesProvider } from "@/context/FavoritesContext";

vi.mock("next/image", () => ({
  default: () => null,
}));

function renderFavoriteButton() {
  return render(
    <FavoritesProvider>
      <FavoriteButton id="123" title="Appartement cosy" />
    </FavoritesProvider>
  );
}

describe("Gestion des favoris", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    cleanup();
  });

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
});