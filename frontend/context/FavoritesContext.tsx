"use client";

import {
  createContext,
  useContext,
  useSyncExternalStore,
  ReactNode,
} from "react";

type FavoritesContextType = {
  favorites: string[];
  toggleFavorite: (id: string) => void;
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

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const snapshot = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  const favorites: string[] = JSON.parse(snapshot);

  function toggleFavorite(id: string) {
    const currentFavorites: string[] = JSON.parse(getSnapshot());

    const updatedFavorites = currentFavorites.includes(id)
      ? currentFavorites.filter((favorite) => favorite !== id)
      : [...currentFavorites, id];

    localStorage.setItem("favorites", JSON.stringify(updatedFavorites));

    window.dispatchEvent(new Event("favorites-change"));
  }

  return (
    <FavoritesContext.Provider value={{ favorites, toggleFavorite }}>
      {children}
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