export default function HowItWorks() {
  return (
    <section className="mt-16 bg-white py-8 text-center">

      <h2 className="text-2xl font-bold">
        Comment ça marche ?
      </h2>

      <p className="mx-auto mt-3 max-w-[660px] text-sm">
        Que vous partiez pour un week-end improvisé, des vacances en famille
        ou un voyage professionnel, Kasa vous aide à trouver un lieu qui vous
        ressemble.
      </p>

      <div className="mx-auto mt-8 grid max-w-[840px] grid-cols-1 gap-4 sm:grid-cols-3">

        <div className="min-h-48 rounded-[10px] bg-main-red p-6 text-left text-white">
          <h3 className="mb-3 text-lg font-medium">Recherchez</h3>

          <p className="text-sm">
            Explorez les logements disponibles et trouvez celui qui vous correspond.
          </p>
        </div>

        <div className="min-h-48 rounded-[10px] bg-main-red p-6 text-left text-white">
          <h3 className="mb-3 text-lg font-medium">Réservez</h3>

          <p className="text-sm">
            Contactez votre hôte et réservez votre prochain séjour.
          </p>
        </div>

        <div className="min-h-48 rounded-[10px] bg-main-red p-6 text-left text-white">
          <h3 className="mb-3 text-lg font-medium">Vivez l&apos;expérience</h3>

          <p className="text-sm">
            Profitez de votre séjour dans un logement unique et chaleureux.
          </p>
        </div>

      </div>
    </section>
  );
}