import Image from "next/image";
import PropertyList from "@/components/properties/PropertyList";
import { getProperties } from "@/lib/properties"
import HowItWorks from "@/components/home/HowItWorks";

export default async function Home() {
  const properties = await getProperties();

  return (
    <section className="mx-auto w-full max-w-[1160px] px-6 pb-16 pt-10">

      <div className="mb-10 text-center">
        <h1 className="mb-3 text-[32px] font-bold text-main-red">
          Chez vous, partout et ailleurs
        </h1>

        <p className="text-sm">
          Avec Kasa, vivez des séjours uniques dans des hébergements chaleureux,
          sélectionnés avec soin par nos hôtes.
        </p>
      </div>

      <div className="relative mb-10 h-[450px] overflow-hidden rounded-2xl">
        <Image
          src="/images/banner.jpg"
          alt="Maison contemporaine en pleine nature"
          fill
          sizes="(max-width: 767px) 100vw, 1112px"
          loading="eager"
          fetchPriority="high"
          className="object-cover"
        />
      </div>

      <div id="logements">
        <PropertyList properties={properties} />
      </div>

      <HowItWorks />
    </section>
  );
}