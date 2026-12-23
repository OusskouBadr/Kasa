import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { FavoritesProvider } from "@/context/FavoritesContext";
import { getAccountFavorites } from "@/lib/favorites";

const inter = Inter({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.SITE_URL ?? "http://localhost:3000"
  ),

  title: {
    default: "Kasa",
    template: "%s | Kasa",
  },

  description: "Location de logements entre particuliers.",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const account = await getAccountFavorites();

  return (
    <html lang="fr">
      <body
        className={`${inter.className} flex min-h-screen flex-col bg-light-orange text-black`}
      >
        <FavoritesProvider
          key={account ? `account-${account.userId}` : "guest"}
          account={account}
        >
          <Header />

          <main className="flex flex-1 flex-col">
            {children}
          </main>

          <Footer />
        </FavoritesProvider>
      </body>
    </html>
  );
}