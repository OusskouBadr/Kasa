import FavoritesList from "@/components/favorites/FavoritesList";
import { getProperties } from "@/lib/properties";

export default async function FavoritesPage() {
  const properties = await getProperties();

  return (
    <section className="mx-auto w-full max-w-[1160px] px-6 pb-16 pt-20">

      <div className="mb-[70px] text-center">
        <h1 className="mb-3 text-[32px] font-bold text-main-red">
          Vos favoris
        </h1>

        <p className="text-sm">
          Retrouvez ici tous les logements que vous avez aimés.
        </p>

        <p className="text-sm">
          Prêts à réserver ? Un simple clic et votre prochain séjour est en route.
        </p>
      </div>

      <FavoritesList properties={properties} />

    </section>
  );
}