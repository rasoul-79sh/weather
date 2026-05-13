"use client";

import { createContext, useContext, useEffect, useState } from "react";
import {
  getFavorites,
  addFavorite as addFav,
  removeFavorite as removeFav,
  isFavorite as isFav,
  type StoredCity,
} from "@/lib/storage";

type FavoritesContextType = {
  favorites: StoredCity[];
  addFavorite: (city: StoredCity) => void;
  removeFavorite: (lat: number, lon: number) => void;
  isFavorite: (lat: number, lon: number) => boolean;
};

const FavoritesContext = createContext<FavoritesContextType | null>(null);

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
  const [favorites, setFavorites] = useState<StoredCity[]>([]);

  useEffect(() => {
    setFavorites(getFavorites());
  }, []);

  const addFavorite = (city: StoredCity) => {
    addFav(city);
    setFavorites(getFavorites());
  };

  const removeFavorite = (lat: number, lon: number) => {
    removeFav(lat, lon);
    setFavorites(getFavorites());
  };

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        addFavorite,
        removeFavorite,
        isFavorite: isFav,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const ctx = useContext(FavoritesContext);
  if (!ctx) throw new Error("useFavorites must be used within FavoritesProvider");
  return ctx;
}
