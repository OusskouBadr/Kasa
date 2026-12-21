import Image from "next/image";
import Link from "next/link";

export default function Header() {
  return (
    <header className="w-full">
      {/* Desktop */}
      <nav className="hidden md:flex mx-auto mt-10 w-full max-w-[782px] h-[56px] items-center justify-between gap-5 bg-white rounded-[10px] px-[100px] py-2">

        <div className="flex items-center gap-7 text-sm">
          <Link href="/">Accueil</Link>
          <Link href="/a-propos">À propos</Link>
        </div>

        <Link href="/">
          <Image
            src="/images/logo-kasa-full.svg"
            alt="Kasa - Accueil"
            width={116}
            height={44}
          />
        </Link>

        <div className="flex items-center gap-8 text-sm text-main-red">
          <Link href="/logement/ajouter">
            + Ajouter un logement
          </Link>

          <div className="flex items-center gap-3">
            <Link href="/favoris" aria-label="Vos favoris">
              <Image
                src="/icons/heart.svg"
                alt=""
                width={16}
                height={16}
              />
            </Link>

            <span className="h-3 w-px bg-grey-dark" />

            <Link href="/messagerie" aria-label="Messagerie">
              <Image
                src="/icons/message.svg"
                alt=""
                width={16}
                height={16}
              />
            </Link>
          </div>
        </div>
      </nav>

      {/* Mobile */}
      <nav className="relative flex md:hidden items-center justify-between bg-white px-4 py-4">
        <Link href="/">
          <Image
            src="/images/logo-kasa.svg"
            alt="Kasa - Accueil"
            width={48}
            height={52}
          />
        </Link>

        <details>
          <summary className="cursor-pointer list-none [&::-webkit-details-marker]:hidden" aria-label="Menu de navigation">
            <Image
              src="/icons/menu.svg"
              alt=""
              width={28}
              height={28}
            />
          </summary>

          <div className="absolute right-0 top-full z-50 flex w-full flex-col gap-5 bg-white p-6 shadow-md">
            <Link href="/">Accueil</Link>
            <Link href="/a-propos">À propos</Link>
            <Link href="/logement/ajouter">Ajouter un logement</Link>
            <Link href="/favoris">Vos favoris</Link>
            <Link href="/messagerie">Messagerie</Link>
          </div>
        </details>
      </nav>
    </header>
  );
}