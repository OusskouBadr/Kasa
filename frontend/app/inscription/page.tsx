"use client";

import Link from "next/link";
import { useActionState } from "react";
import { register } from "@/lib/auth";

export default function RegisterPage() {
  const [state, action, pending] = useActionState(register, {
    error: "",
  });

  return (
    <section className="mx-auto my-12 w-full max-w-[742px] px-4 md:my-12 md:px-0">
      <div className="flex flex-col items-center justify-center gap-[38px] rounded-[10px] border border-grey-light bg-white px-6 py-10 md:min-h-[797px] md:p-20">

        <div className="max-w-[500px] text-center">
          <h1 className="text-2xl font-bold text-main-red md:text-[32px]">
            Rejoignez la communauté Kasa
          </h1>

          <p className="mt-3 text-sm">
            Créez votre compte et commencez à voyager autrement :
            réservez des logements uniques, découvrez de nouvelles
            destinations et partagez vos propres lieux avec
            d&apos;autres voyageurs.
          </p>
        </div>

        <form
          action={action}
          className="flex w-full max-w-[360px] flex-col gap-6"
        >
          <div className="flex flex-col gap-2">
            <label htmlFor="lastName" className="text-sm">
              Nom
            </label>

            <input
              id="lastName"
              name="lastName"
              type="text"
              autoComplete="family-name"
              required
              className="h-10 rounded-md border border-grey-light px-3 outline-main-red"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="firstName" className="text-sm">
              Prénom
            </label>

            <input
              id="firstName"
              name="firstName"
              type="text"
              autoComplete="given-name"
              required
              className="h-10 rounded-md border border-grey-light px-3 outline-main-red"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="email" className="text-sm">
              Adresse email
            </label>

            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              className="h-10 rounded-md border border-grey-light px-3 outline-main-red"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="password" className="text-sm">
              Mot de passe
            </label>

            <input
              id="password"
              name="password"
              type="password"
              autoComplete="new-password"
              minLength={6}
              required
              className="h-10 rounded-md border border-grey-light px-3 outline-main-red"
            />
          </div>

          <label className="flex cursor-pointer items-center gap-2 text-xs text-grey-dark">
            <input
              type="checkbox"
              name="terms"
              required
              className="accent-main-red"
            />

            <span>
              J&apos;accepte les{" "}
              <span className="underline">
                conditions générales d&apos;utilisation
              </span>
            </span>
          </label>

          {state.error && (
            <p role="alert" className="text-center text-sm text-main-red">
              {state.error}
            </p>
          )}

          <div className="mt-3 flex flex-col items-center gap-5">
            <button
              type="submit"
              disabled={pending}
              className="h-9 w-full max-w-[230px] cursor-pointer rounded-[10px] bg-main-red text-sm text-white hover:bg-dark-orange disabled:opacity-50"
            >
              {pending ? "Inscription..." : "S'inscrire"}
            </button>

            <Link
              href="/connexion"
              className="text-sm text-main-red hover:underline"
            >
              Déjà membre ? Se connecter
            </Link>
          </div>
        </form>

      </div>
    </section>
  );
}