import { redirect } from "next/navigation";
import type { ReactNode } from "react";
import { getSession } from "@/lib/session";
import BecomeOwner from "@/components/properties/BecomeOwner";

export default async function AddPropertyLayout({
  children,
}: {
  children: ReactNode;
}) {
  const user = await getSession();

  if (!user) {
    redirect("/connexion");
  }

  if (user.role === "client") {
    return <BecomeOwner />;
  }

  return children;
}