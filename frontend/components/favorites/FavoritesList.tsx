"use client";

import { useFavorites } from "@/context/FavoritesContext";
import PropertyList from "@/components/properties/PropertyList";
import { Property } from "@/types/property";
import Link from "next/link";

export default function FavoritesList({
  properties,
}: {
  properties: Property[];
}) {
  const { favorites } = useFavorites();

  const favoriteProperties = properties.filter((property) =>
    favorites.includes(property.id)
  );

  if (favoriteProperties.length === 0) {
    return (
      <div className="py-16 text-center">
        <p>Vous n&apos;avez aucun logement favori.</p>

        <Link
          href="/"
          className="mt-6 inline-block rounded-lg bg-main-red px-6 py-3 text-white"
        >
          Découvrir les logements
        </Link>
      </div>
    );
  }

  return (
    <PropertyList
      properties={favoriteProperties}
      favoritePage={true}
    />
  );
}