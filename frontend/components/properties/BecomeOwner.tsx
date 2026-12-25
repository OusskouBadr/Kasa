"use client";

import Link from "next/link";
import { useActionState } from "react";
import { becomeOwner } from "@/lib/auth";

export default function BecomeOwner() {
  const [state, action, pending] = useActionState(becomeOwner, {
    error: "",
  });

  return (
    <section className="mx-auto my-12 w-full max-w-[742px] px-4 md:my-24">
      <div className="flex flex-col items-center gap-8 rounded-[10px] border border-grey-light bg-white px-6 py-12 md:p-20">

        <h1 className="text-center text-2xl font-bold text-main-red md:text-[32px]">
          Devenez propriétaire
        </h1>

        <p className="max-w-[400px] text-center text-sm">
          Publiez votre premier logement et proposez-le à la communauté Kasa.
        </p>

        <form action={action} className="flex flex-col items-center gap-4">
          <button
            type="submit"
            disabled={pending}
            className="cursor-pointer rounded-[10px] bg-main-red px-8 py-2 text-sm text-white hover:bg-dark-orange disabled:opacity-50"
          >
            {pending ? "Chargement..." : "Devenir propriétaire"}
          </button>

          {state.error && (
            <p role="alert" className="text-sm text-main-red">
              {state.error}
            </p>
          )}
        </form>

        <Link href="/" className="text-sm text-main-red">
          Retour à l&apos;accueil
        </Link>

      </div>
    </section>
  );
}