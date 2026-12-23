import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "À propos",
  description:
    "Découvrez Kasa, notre mission et notre engagement pour des séjours uniques entre particuliers.",
  alternates: {
    canonical: "/a-propos",
  },
};

export default function AboutPage() {
  return (
    <section className="mx-auto w-full max-w-[1160px] px-6 pb-12 pt-10">

      {/* Présentation */}
      <div className="mx-auto mb-10 max-w-3xl space-y-4 text-center">

        <h1 className="text-[32px] font-bold text-main-red">
          À propos
        </h1>

        <p className="text-sm">
          Chez Kasa, nous croyons que chaque voyage mérite un lieu
          unique où se sentir bien.
        </p>

        <p className="text-sm">
          Depuis notre création, nous mettons en relation des voyageurs
          en quête d&apos;authenticité avec des hôtes passionnés qui
          aiment partager leur région et leurs bonnes adresses.
        </p>

      </div>

      {/* Bannière */}
      <div className="relative mb-10 h-[450px] overflow-hidden rounded-2xl">

        <Image
          src="/images/about-house.jpg"
          alt="Maison en bois entourée de nature"
          fill
          sizes="(max-width: 767px) 100vw, 1112px"
          quality={90}
          loading="eager"
          fetchPriority="high"
          className="object-cover object-center"
        />

      </div>

      {/* Notre mission */}
      <div className="grid gap-4 md:grid-cols-[1.2fr_1fr] md:grid-rows-2 md:gap-x-6">

        <div className="space-y-4 md:self-end">

          <h2 className="text-lg font-bold text-main-red">
            Notre mission est simple :
          </h2>

          <ol className="list-decimal space-y-4 pl-5 text-sm">
            <li>
              Offrir une plateforme fiable et simple d&apos;utilisation
            </li>

            <li>
              Proposer des hébergements variés et de qualité
            </li>

            <li>
              Favoriser des échanges humains et chaleureux entre hôtes
              et voyageurs
            </li>
          </ol>

        </div>

        <div className="relative h-[450px] overflow-hidden rounded-2xl md:col-start-2 md:row-span-2 md:row-start-1">

          <Image
            src="/images/about-chalet.jpg"
            alt="Chalet chaleureux à la montagne"
            fill
            sizes="(max-width: 767px) 100vw, 500px"
            quality={90}
            className="object-cover object-center"
          />

        </div>

        <p className="text-lg font-medium text-main-red md:col-start-1 md:row-start-2 md:self-start">
          Que vous cherchiez un appartement cosy en centre-ville, une
          maison en bord de mer ou un chalet à la montagne, Kasa vous
          accompagne pour que chaque séjour devienne un souvenir
          inoubliable.
        </p>

      </div>

    </section>
  );
}