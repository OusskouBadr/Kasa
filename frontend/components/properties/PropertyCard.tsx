import Image from "next/image";
import Link from "next/link";
import { Property } from "@/types/property";
import FavoriteButton from "@/components/favorites/FavoriteButton";

export default function PropertyCard({
  property,
  eager = false,
  favoritePage = false,
}: {
  property: Property;
  eager?: boolean;
  favoritePage?: boolean;
}) {

  return (
    <article className="relative overflow-hidden rounded-[10px] bg-white">

      <Link href={`/logement/${property.slug}`} className="block">

        <div className="relative h-[375px] w-full">
        <Image
          src={property.cover}
          alt={property.title}
          fill
          quality={90}
          loading={eager ? "eager" : "lazy"}
          sizes="600px"
          className="object-cover"
        />
        </div>

        <div className="flex min-h-[150px] flex-col p-6">

          <h2 className="text-base font-medium">
            {property.title}
          </h2>

          <p className="mt-2 text-xs text-grey-dark">
            {property.location}
          </p>

          <p className="mt-auto pt-6 text-sm">
            <span className="font-medium">
              {property.price_per_night} €
            </span>{" "}
            par nuit
          </p>

        </div>
      </Link>

      <FavoriteButton
        id={property.id}
        title={property.title}
        favoritePage={favoritePage}
      />
    </article>
  );
}