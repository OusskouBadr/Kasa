import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

import { getPropertyBySlug } from "@/lib/properties";
import Carousel from "@/components/properties/Carousel";
import Collapse from "@/components/properties/Collapse";

// Génération dynamique des métadonnées SEO de chaque logement
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const property = await getPropertyBySlug(slug);

  if (!property) {
    return {
      title: "Logement introuvable",
      robots: { index: false },
    };
  }

  const description =
    property.description?.slice(0, 160) ??
    `Découvrez ${property.title} sur Kasa.`;

  return {
    title: property.title,
    description,

    // Adresse de référence du logement
    alternates: {
      canonical: `/logement/${property.slug}`,
    },

    // Aperçu du logement lors du partage sur les réseaux sociaux
    openGraph: {
      title: `${property.title} | Kasa`,
      description,
      url: `/logement/${property.slug}`,
      images: [property.cover],
    },
  };
}

export default async function PropertyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const property = await getPropertyBySlug(slug);

  if (!property) {
    notFound();
  }

  const pictures = property.pictures.length
    ? property.pictures
    : property.cover
      ? [property.cover]
      : [];

  const siteUrl = process.env.SITE_URL ?? "http://localhost:3000";

  // Données structurées Schema.org du logement
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": ["Accommodation", "Product"],

    // Informations principales du logement
    name: property.title,
    description: property.description ?? undefined,
    identifier: property.id,
    image: pictures,
    address: property.location,
    url: `${siteUrl}/logement/${property.slug}`,

    // Équipements disponibles dans le logement
    amenityFeature: property.equipments.map((equipment) => ({
      "@type": "LocationFeatureSpecification",
      name: equipment,
      value: true,
    })),

    // Informations commerciales de l'offre de location
    offers: {
      "@type": "Offer",
      businessFunction: "http://purl.org/goodrelations/v1#LeaseOut",
      price: property.price_per_night,
      priceCurrency: "EUR",

      // Précise que le prix est exprimé par nuit
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: property.price_per_night,
        priceCurrency: "EUR",
        unitText: "nuit",
      },
    },
  };

  return (
    <section className="mx-auto max-w-[1008px] px-5 pb-20 pt-6 lg:pt-24">

      {/* Insertion des données structurées JSON-LD pour les moteurs de recherche */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <Link
        href="/"
        className="mb-10 inline-block rounded-[10px] bg-grey-light px-4 py-2 text-sm text-grey-dark"
      >
        ← Retour aux annonces
      </Link>

      <div className="grid gap-3 lg:grid-cols-[minmax(0,616px)_minmax(0,340px)]">

        <div className="min-w-0 space-y-6">

          <Carousel
            pictures={pictures}
            title={property.title}
          />

          <article className="space-y-8 rounded-[10px] bg-white p-6">

            <div>
              <h1 className="text-2xl font-medium">
                {property.title}
              </h1>

              <div className="mt-4 flex items-center gap-2 text-xs text-grey-dark">
                <Image
                  src="/icons/location.svg"
                  alt=""
                  width={14}
                  height={14}
                />
                {property.location}
              </div>

              <p className="mt-4 text-sm">
                <span className="font-medium">
                  {property.price_per_night} €
                </span>{" "}
                par nuit
              </p>
            </div>

            <Collapse title="Description">
              <p className="text-sm leading-relaxed">
                {property.description}
              </p>
            </Collapse>

            <Collapse title="Équipements">
              <ul className="flex flex-wrap gap-2">
                {property.equipments.map((equipment) => (
                  <li
                    key={equipment}
                    className="rounded-md bg-grey-light px-4 py-2 text-xs text-grey-dark"
                  >
                    {equipment}
                  </li>
                ))}
              </ul>
            </Collapse>

            <Collapse title="Catégorie">
              <ul className="flex flex-wrap gap-2">
                {property.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-md bg-grey-light px-4 py-2 text-xs text-grey-dark"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </Collapse>

          </article>
        </div>

        {property.host && (
          <aside className="self-start rounded-[10px] bg-white p-6">

            <h2 className="mb-6 font-medium">
              Votre hôte
            </h2>

            <div className="mb-6 flex items-center gap-4">

              {property.host.picture && (
                <Image
                  src={property.host.picture}
                  alt={property.host.name}
                  width={82}
                  height={82}
                  className="h-[82px] w-[82px] rounded-[10px] object-cover"
                />
              )}

              <p className="flex-1 text-sm">
                {property.host.name}
              </p>

              <span className="flex items-center gap-1 rounded-md bg-grey-light px-2 py-1 text-sm">
                <span className="text-main-red">★</span>
                {property.rating_avg ?? "—"}
              </span>

            </div>

            <div className="flex flex-col gap-2">

              <Link
                href={`/messagerie?property=${property.id}`}
                className="rounded-[10px] bg-main-red py-2 text-center text-sm text-white hover:bg-dark-orange"
              >
                Contacter l&apos;hôte
              </Link>

              <Link
                href={`/messagerie?property=${property.id}`}
                className="rounded-[10px] bg-main-red py-2 text-center text-sm text-white hover:bg-dark-orange"
              >
                Envoyer un message
              </Link>

            </div>
          </aside>
        )}

      </div>
    </section>
  );
}