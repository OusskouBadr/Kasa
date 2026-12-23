"use client";

import Link from "next/link";
import { useActionState } from "react";
import { login } from "@/lib/auth";

export default function LoginPage() {
  const [state, action, pending] = useActionState(login, {
    error: "",
  });

  return (
    <section className="mx-auto my-12 w-full max-w-[742px] px-4 md:my-24 md:px-0">
      <div className="flex flex-col items-center justify-center gap-[38px] rounded-[10px] border border-grey-light bg-white px-6 py-10 md:min-h-[590px] md:p-20">

        <div className="max-w-[400px] text-center">
          <h1 className="text-2xl font-bold text-main-red md:text-[32px]">
            Heureux de vous revoir
          </h1>

          <p className="mt-3 text-sm">
            Connectez-vous pour retrouver vos réservations, vos annonces
            et tout ce qui rend vos séjours uniques.
          </p>
        </div>

        <form
          action={action}
          className="flex w-full max-w-[360px] flex-col gap-6"
        >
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
              autoComplete="current-password"
              required
              className="h-10 rounded-md border border-grey-light px-3 outline-main-red"
            />
          </div>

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
              {pending ? "Connexion..." : "Se connecter"}
            </button>

            <button
              type="button"
              disabled
              className="text-sm text-main-red"
            >
              Mot de passe oublié
            </button>

            <Link
              href="/inscription"
              className="text-center text-sm text-main-red hover:underline"
            >
              Pas encore de compte ? Inscrivez-vous
            </Link>
          </div>
        </form>

      </div>
    </section>
  );
}