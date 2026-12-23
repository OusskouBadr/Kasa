import { describe, it, expect, afterEach, vi } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import Carousel from "@/components/properties/Carousel";

vi.mock("next/image", () => ({
  default: () => null,
}));

const pictures = [
  "/images/photo1.jpg",
  "/images/photo2.jpg",
  "/images/photo3.jpg",
];

describe("Carrousel des logements", () => {
  afterEach(() => {
    cleanup();
  });

  it("affiche la première image au chargement", () => {
    render(<Carousel pictures={pictures} title="Appartement cosy" />);

    expect(screen.getByText("Image 1 sur 3")).toBeInTheDocument();
  });

  it("affiche l'image suivante", async () => {
    render(<Carousel pictures={pictures} title="Appartement cosy" />);

    await userEvent.click(
      screen.getByRole("button", { name: "Image suivante" })
    );

    expect(screen.getByText("Image 2 sur 3")).toBeInTheDocument();
  });

  it("revient à la dernière image depuis la première", async () => {
    render(<Carousel pictures={pictures} title="Appartement cosy" />);

    await userEvent.click(
      screen.getByRole("button", { name: "Image précédente" })
    );

    expect(screen.getByText("Image 3 sur 3")).toBeInTheDocument();
  });

  it("revient à la première image depuis la dernière", async () => {
    render(<Carousel pictures={pictures} title="Appartement cosy" />);

    await userEvent.click(
      screen.getByRole("button", { name: "Image précédente" })
    );

    await userEvent.click(
      screen.getByRole("button", { name: "Image suivante" })
    );

    expect(screen.getByText("Image 1 sur 3")).toBeInTheDocument();
  });

  it("affiche l'image correspondant à une miniature", async () => {
    render(<Carousel pictures={pictures} title="Appartement cosy" />);

    await userEvent.click(
      screen.getByRole("button", { name: "Afficher la photo 3" })
    );

    expect(screen.getByText("Image 3 sur 3")).toBeInTheDocument();
  });

  it("permet la navigation au clavier", async () => {
    const user = userEvent.setup();

    render(<Carousel pictures={pictures} title="Appartement cosy" />);

    await user.tab();
    await user.keyboard("{ArrowRight}");

    expect(screen.getByText("Image 2 sur 3")).toBeInTheDocument();
  });

  it("masque les flèches lorsqu'il n'y a qu'une seule image", () => {
    render(
      <Carousel pictures={[pictures[0]]} title="Appartement cosy" />
    );

    expect(
      screen.queryByRole("button", { name: "Image précédente" })
    ).not.toBeInTheDocument();

    expect(
      screen.queryByRole("button", { name: "Image suivante" })
    ).not.toBeInTheDocument();
  });
});