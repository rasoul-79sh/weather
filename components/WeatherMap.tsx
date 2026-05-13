"use client";

type Props = { lat: number; lon: number; zoom?: number };

// Open-Meteo map layers: clouds, precipitation, etc.
// Using static map image from Open-Meteo for simplicity (no extra lib)
const MAP_BASE = "https://open-meteo.com/en/maps";

export function WeatherMap({ lat, lon, zoom = 6 }: Props) {
  // Open-Meteo maps URL with layer (clouds, precipitation, etc.)
  const mapUrl = `${MAP_BASE}?latitude=${lat}&longitude=${lon}&zoom=${zoom}&layer=clouds&layer=precipitation`;

  return (
    <div className="rounded-3xl overflow-hidden bg-white/90 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 backdrop-blur-sm shadow-lg dark:shadow-none overflow-hidden">
      <div className="p-4 border-b border-slate-200 dark:border-white/10">
        <h3 className="text-lg font-semibold text-slate-800 dark:text-white">نقشه آب و هوا</h3>
        <p className="text-sm text-slate-600 dark:text-white/60">ابر و بارش</p>
      </div>
      <div className="relative w-full aspect-[4/3] min-h-[280px]">
        <iframe
          title="Weather map"
          src={mapUrl}
          className="absolute inset-0 w-full h-full border-0"
          allowFullScreen
        />
      </div>
    </div>
  );
}
