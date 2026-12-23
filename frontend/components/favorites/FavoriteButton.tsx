"use client";

import Image from "next/image";
import { useFavorites } from "@/context/FavoritesContext";

export default function FavoriteButton({
  id,
  title,
  favoritePage = false,
}: {
  id: string;
  title: string;
  favoritePage?: boolean;
}) {
  const { favorites, toggleFavorite, pending } = useFavorites();
  const isFavorite = favorites.includes(id);

  return (
    <button
      type="button"
      onClick={() => toggleFavorite(id)}
      disabled={pending}
      aria-pressed={isFavorite}
      aria-label={`Favori : ${title}`}
      className={`absolute right-4 top-4 flex h-8 w-8 cursor-pointer items-center justify-center rounded-md ${
        favoritePage ? "bg-main-red" : "bg-grey-light"
      }`}
    >
    <Image
    src={
        favoritePage
        ? "/icons/heart-favorite.svg"
        : isFavorite
            ? "/icons/heart-filled.svg"
            : "/icons/heart-default.svg"
    }
    alt=""
    width={16}
    height={16}
    className={!favoritePage && !isFavorite ? "brightness-[0.53]" : ""}
    />
    </button>
  );
}