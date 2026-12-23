"use client";

import {
  createContext,
  useContext,
  useSyncExternalStore,
  useState,
  useRef,
  type ReactNode,
} from "react";

import {
  updateAccountFavorite,
  type AccountFavorites,
} from "@/lib/favorites";

type FavoritesContextType = {
  favorites: string[];
  toggleFavorite: (id: string) => Promise<void>;
  pending: boolean;
};

const FavoritesContext = createContext<FavoritesContextType | null>(null);

function subscribe(callback: () => void) {
  window.addEventListener("favorites-change", callback);
  window.addEventListener("storage", callback);

  return () => {
    window.removeEventListener("favorites-change", callback);
    window.removeEventListener("storage", callback);
  };
}

function getSnapshot() {
  return localStorage.getItem("favorites") ?? "[]";
}

function getServerSnapshot() {
  return "[]";
}

export function FavoritesProvider({
  children,
  account = null,
}: {
  children: ReactNode;
  account?: AccountFavorites | null;
}) {
  const snapshot = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  const localFavorites: string[] = JSON.parse(snapshot);

  const [accountFavorites, setAccountFavorites] = useState(
    account?.favorites ?? []
  );

  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const loadingRef = useRef(false);

  const favorites = account ? accountFavorites : localFavorites;

  async function toggleFavorite(id: string) {

    // Utilisateur connecté : enregistrement dans SQLite.
    if (account) {
      if (!account.userId || account.error || loadingRef.current) {
        return;
      }

      loadingRef.current = true;
      setPending(true);
      setError("");

      const shouldAdd = !accountFavorites.includes(id);

      try {
        const result = await updateAccountFavorite(
          id,
          shouldAdd,
          account.userId
        );

        if (result.error) {
          setError(result.error);
          return;
        }

        setAccountFavorites((current) =>
          shouldAdd
            ? [...current, id]
            : current.filter((favorite) => favorite !== id)
        );
      } catch {
        setError("Impossible de modifier vos favoris.");
      } finally {
        loadingRef.current = false;
        setPending(false);
      }

      return;
    }

    // Visiteur : enregistrement dans localStorage.
    const currentFavorites: string[] = JSON.parse(getSnapshot());

    const updatedFavorites = currentFavorites.includes(id)
      ? currentFavorites.filter((favorite) => favorite !== id)
      : [...currentFavorites, id];

    localStorage.setItem(
      "favorites",
      JSON.stringify(updatedFavorites)
    );

    window.dispatchEvent(new Event("favorites-change"));
  }

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        toggleFavorite,
        pending: pending || Boolean(account?.error),
      }}
    >
      {children}

      {(error || account?.error) && (
        <p
          role="alert"
          className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-lg bg-main-red px-6 py-3 text-sm text-white shadow-lg"
        >
          {error || account?.error}
        </p>
      )}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);

  if (!context) {
    throw new Error("FavoritesProvider est manquant");
  }

  return context;
}