"use client";

import { Heart } from "lucide-react";
import { useFavorites } from "@/components/providers/FavoritesProvider";

type Props = {
  name: string;
  lat: number;
  lon: number;
  country: string;
};

export function AddToFavorites({ name, lat, lon, country }: Props) {
  const { addFavorite, removeFavorite, isFavorite } = useFavorites();
  const fav = isFavorite(lat, lon);

  const toggle = () => {
    if (fav) removeFavorite(lat, lon);
    else addFavorite({ name, lat, lon, country });
  };

  return (
    <button
      type="button"
      onClick={toggle}
      className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-colors shadow dark:shadow-none ${
        fav
          ? "bg-rose-500/30 text-rose-700 dark:text-rose-300 hover:bg-rose-500/40"
          : "bg-white/80 dark:bg-white/10 text-slate-700 dark:text-white hover:bg-white dark:hover:bg-white/20"
      }`}
      title={fav ? "حذف از محبوب‌ها" : "افزودن به محبوب‌ها"}
    >
      <Heart className={`w-5 h-5 ${fav ? "fill-current" : ""}`} />
      {fav ? "در محبوب‌ها" : "افزودن به محبوب‌ها"}
    </button>
  );
}
