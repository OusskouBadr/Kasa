import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex flex-1 flex-col items-center justify-center px-6 py-16 text-center">

      <h1 className="text-[100px] font-extrabold leading-none text-main-red">
        404
      </h1>

      <p className="mt-5 max-w-[340px] text-sm">
        Il semble que la page que vous cherchez ait pris des vacances...
        ou n&apos;ait jamais existé.
      </p>

      <div className="mt-10 flex w-full max-w-[200px] flex-col gap-3">

        <Link
          href="/"
          className="flex h-9 items-center justify-center rounded-[10px] bg-main-red text-sm text-white hover:bg-dark-orange"
        >
          Accueil
        </Link>

        <Link
          href="/#logements"
          className="flex h-9 items-center justify-center rounded-[10px] bg-main-red text-sm text-white hover:bg-dark-orange"
        >
          Logements
        </Link>

      </div>
    </section>
  );
}