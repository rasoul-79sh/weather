"use client";

import { Droplets, Wind, Cloud, Sunrise, Sunset } from "lucide-react";
import { useUnit, toDisplayTemp, tempSuffix } from "@/components/providers/UnitProvider";
import { WEATHER_CODES } from "@/lib/types";
import type { WeatherData } from "@/lib/types";

type Props = { data: WeatherData };

function formatTime(iso: string) {
  return new Date(iso).toLocaleTimeString("fa-IR", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function CurrentWeather({ data }: Props) {
  const { unit } = useUnit();
  const c = data.current;
  const today = data.daily;
  const code = WEATHER_CODES[c.weather_code] ?? { label: "نامشخص", icon: "cloud" };
  const temp = Math.round(toDisplayTemp(c.temperature, unit));
  const sunrise = today.sunrise?.[0] ? formatTime(today.sunrise[0]) : null;
  const sunset = today.sunset?.[0] ? formatTime(today.sunset[0]) : null;

  return (
    <div className="rounded-3xl bg-white/90 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 p-6 backdrop-blur-sm shadow-lg dark:shadow-none">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="text-6xl md:text-7xl font-bold text-slate-800 dark:text-white tabular-nums">
            {temp}
            <span className="text-3xl text-slate-600 dark:text-white/70">{tempSuffix(unit)}</span>
          </div>
          <div>
            <p className="text-xl text-slate-800 dark:text-white/90 font-medium">{code.label}</p>
            <p className="text-slate-600 dark:text-white/60">
              احساس: {Math.round(toDisplayTemp(c.apparent_temperature, unit))}
              {tempSuffix(unit)}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-4 text-slate-700 dark:text-white/80">
          <span className="flex items-center gap-2">
            <Droplets className="w-5 h-5 text-sky-600 dark:text-sky-300" />
            رطوبت {c.relative_humidity_2m}%
          </span>
          <span className="flex items-center gap-2">
            <Wind className="w-5 h-5 text-sky-600 dark:text-sky-300" />
            باد {c.wind_speed_10m} km/h
          </span>
          <span className="flex items-center gap-2">
            <Cloud className="w-5 h-5 text-sky-600 dark:text-sky-300" />
            ابر {c.cloud_cover}%
          </span>
        </div>
      </div>
      {(sunrise || sunset) && (
        <div className="mt-4 pt-4 border-t border-slate-200 dark:border-white/10 flex gap-6 text-slate-700 dark:text-white/80">
          {sunrise && (
            <span className="flex items-center gap-2">
              <Sunrise className="w-5 h-5 text-amber-500 dark:text-amber-400" />
              طلوع {sunrise}
            </span>
          )}
          {sunset && (
            <span className="flex items-center gap-2">
              <Sunset className="w-5 h-5 text-amber-600 dark:text-amber-600" />
              غروب {sunset}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
