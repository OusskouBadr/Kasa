import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";
import { cookies } from "next/headers";
import type { PropertyDetail } from "@/types/property";
import Messaging from "@/components/messaging/Messasing";

function imageUrl(picture: string | null) {
  if (!picture) return null;

  return picture.startsWith("/uploads/")
    ? new URL(picture, process.env.API_URL).toString()
    : picture;
}

export default async function MessagingPage({
  searchParams,
}: {
  searchParams: Promise<{ property?: string }>;
}) {
  const user = await getSession();

  if (!user) {
    redirect("/connexion");
  }
  
  const token = (await cookies()).get("kasa_token")?.value;

  const profileResponse = await fetch(
    `${process.env.API_URL}/users/${user.id}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  const profile: { picture: string | null } | null = profileResponse.ok
    ? await profileResponse.json()
    : null;

  const { property } = await searchParams;

  let contact: { name: string; title: string; picture: string | null } | null = null;

  if (property) {
    const response = await fetch(
      `${process.env.API_URL}/properties/${encodeURIComponent(property)}`
    );

    if (response.ok) {
      const logement: PropertyDetail = await response.json();

      if (logement.host && logement.host.id !== user.id) {
        contact = {
          name: logement.host.name,
          title: logement.title,
          picture: imageUrl(logement.host.picture),
        };
      }
    }
  }

  return (
    <Messaging
      contact={contact}
      userPicture={imageUrl(profile?.picture ?? null)}
      userName={user.name}
    />
  );
}
