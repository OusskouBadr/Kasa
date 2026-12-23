import Image from "next/image";
import Link from "next/link";
import { cookies } from "next/headers";
import { logout } from "@/lib/auth";

export default async function Header() {
  const cookieStore = await cookies();
  const hasSession = Boolean(cookieStore.get("kasa_token")?.value);

  return (
    <header className="w-full">

      {/* Desktop */}
      <nav className="mx-auto mt-10 hidden h-14 w-full max-w-[782px] items-center justify-between gap-5 rounded-[10px] bg-white px-4 py-2 md:flex lg:px-25">

        <div className="flex items-center gap-7 whitespace-nowrap text-sm">
          <Link href="/">Accueil</Link>
          <Link href="/a-propos">À propos</Link>
        </div>

        <Link href="/" className="shrink-0">
          <Image
            src="/images/logo-kasa-full.svg"
            alt="Kasa - Accueil"
            width={116}
            height={44}
          />
        </Link>

        <div className="flex items-center gap-8 whitespace-nowrap text-sm text-main-red">

          <Link href="/logement/ajouter">
            + Ajouter un logement
          </Link>

          {/* Groupe des icônes */}
          <div className="grid shrink-0 grid-cols-[24px_1px_24px_1px_24px] items-center justify-items-center gap-2">

            <Link
              href="/favoris"
              aria-label="Vos favoris"
              className="flex h-6 w-6 items-center justify-center"
            >
              <Image
                src="/icons/heart.svg"
                alt=""
                width={16}
                height={16}
              />
            </Link>

            <span
              aria-hidden="true"
              className="h-3 w-px bg-grey-dark"
            />

            <Link
              href="/messagerie"
              aria-label="Messagerie"
              className="flex h-6 w-6 items-center justify-center"
            >
              <Image
                src="/icons/message.svg"
                alt=""
                width={16}
                height={16}
              />
            </Link>

            <span
              aria-hidden="true"
              className="h-3 w-px bg-grey-dark"
            />

            {hasSession ? (
              <form action={logout}>
                <button
                  type="submit"
                  aria-label="Se déconnecter"
                  title="Se déconnecter"
                  className="flex h-6 w-6 cursor-pointer items-center justify-center"
                >
                  <Image
                    src="/icons/logout.svg"
                    alt=""
                    width={16}
                    height={16}
                  />
                </button>
              </form>
            ) : (
              <Link
                href="/connexion"
                aria-label="Se connecter"
                title="Se connecter"
                className="flex h-6 w-6 items-center justify-center"
              >
                <Image
                  src="/icons/login.svg"
                  alt=""
                  width={16}
                  height={16}
                />
              </Link>
            )}

          </div>
        </div>
      </nav>

      {/* Mobile */}
      <nav className="relative flex items-center justify-between bg-white px-4 py-4 md:hidden">

        <Link href="/">
          <Image
            src="/images/logo-kasa.svg"
            alt="Kasa - Accueil"
            width={47}
            height={54}
          />
        </Link>

        <details>
          <summary
            className="cursor-pointer list-none [&::-webkit-details-marker]:hidden"
            aria-label="Menu de navigation"
          >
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

            {hasSession ? (
              <form action={logout}>
                <button
                  type="submit"
                  className="cursor-pointer text-main-red"
                >
                  Se déconnecter
                </button>
              </form>
            ) : (
              <Link href="/connexion" className="text-main-red">
                Se connecter
              </Link>
            )}

          </div>
        </details>

      </nav>
    </header>
  );
}