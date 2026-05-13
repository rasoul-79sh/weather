"use client";

import { Heart, MapPin } from "lucide-react";
import { useFavorites } from "@/components/providers/FavoritesProvider";
import type { GeoLocation } from "@/lib/types";

type Props = {
  onSelect: (loc: GeoLocation) => void;
};

export function FavoritesList({ onSelect }: Props) {
  const { favorites, removeFavorite } = useFavorites();

  if (favorites.length === 0) return null;

  return (
    <div className="rounded-3xl bg-white/90 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 p-4 backdrop-blur-sm shadow-lg dark:shadow-none">
      <h3 className="flex items-center gap-2 text-slate-800 dark:text-white font-semibold mb-3">
        <Heart className="w-5 h-5 text-rose-500 dark:text-rose-400" />
        شهرهای محبوب
      </h3>
      <ul className="flex flex-wrap gap-2">
        {favorites.map((c) => (
          <li key={`${c.lat}-${c.lon}`}>
            <div className="flex items-center gap-2 rounded-xl bg-slate-100/80 dark:bg-white/10 hover:bg-slate-200/80 dark:hover:bg-white/15 px-3 py-2 group">
              <button
                type="button"
                onClick={() =>
                  onSelect({
                    id: 0,
                    name: c.name,
                    latitude: c.lat,
                    longitude: c.lon,
                    country_code: "",
                    country: c.country,
                    timezone: "Asia/Tehran",
                  })
                }
                className="flex items-center gap-2 text-slate-800 dark:text-white hover:underline"
              >
                <MapPin className="w-4 h-4 text-sky-500 dark:text-sky-400" />
                {c.name}
              </button>
              <button
                type="button"
                onClick={() => removeFavorite(c.lat, c.lon)}
                className="p-1 rounded-lg hover:bg-rose-500/20 text-rose-500 dark:text-rose-400 opacity-70 group-hover:opacity-100"
                title="حذف از محبوب‌ها"
              >
                <Heart className="w-4 h-4 fill-current" />
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
