"use client";

import { useCallback, useEffect, useState } from "react";
import { MapPin, Loader2, AlertCircle } from "lucide-react";
import { getWeather } from "@/lib/weather-api";
import type { WeatherData } from "@/lib/types";
import type { GeoLocation } from "@/lib/types";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { UnitProvider, useUnit, toDisplayTemp, tempSuffix } from "@/components/providers/UnitProvider";
import { FavoritesProvider } from "@/components/providers/FavoritesProvider";
import { CitySearch } from "@/components/CitySearch";
import { CurrentWeather } from "@/components/CurrentWeather";
import { Forecast7Days } from "@/components/Forecast7Days";
import { Chart24Hours } from "@/components/Chart24Hours";
 import { AnimatedBackground } from "@/components/AnimatedBackground";
import { SocialShare } from "@/components/SocialShare";
import { Header } from "@/components/Header";
import { FavoritesList } from "@/components/FavoritesList";
import { AddToFavorites } from "@/components/AddToFavorites";
import { WEATHER_CODES } from "@/lib/types";

const TEHRAN_DEFAULT: GeoLocation = {
  id: 112931,
  name: "Tehran",
  latitude: 35.6892,
  longitude: 51.389,
  country_code: "IR",
  country: "Iran",
  timezone: "Asia/Tehran",
};

function WeatherContent() {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [location, setLocation] = useState<GeoLocation | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { unit } = useUnit();

  const loadWeather = useCallback(async (loc: GeoLocation) => {
    setLoading(true);
    setError(null);
    try {
      const data = await getWeather(loc.latitude, loc.longitude, loc.timezone);
      setWeather(data);
      setLocation(loc);
    } catch (e) {
      setError(e instanceof Error ? e.message : "خطا در دریافت اطلاعات");
      setWeather(null);
    } finally {
      setLoading(false);
    }
  }, []);

  // Initial: try GPS, then Tehran
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const lat = pos.coords.latitude;
          const lon = pos.coords.longitude;
          loadWeather({
            ...TEHRAN_DEFAULT,
            name: "موقعیت شما",
            latitude: lat,
            longitude: lon,
          });
        },
        () => loadWeather(TEHRAN_DEFAULT)
      );
    } else {
      loadWeather(TEHRAN_DEFAULT);
    }
  }, [loadWeather]);

  const handleSelectCity = (loc: GeoLocation) => {
    loadWeather(loc);
  };

  if (loading && !weather) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 p-4">
        <AnimatedBackground weatherCode={0} />
        <Loader2 className="w-12 h-12 animate-spin text-slate-700 dark:text-white" />
        <p className="text-slate-700 dark:text-white/80">در حال دریافت آب و هوا...</p>
      </div>
    );
  }

  if (error && !weather) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 p-4">
        <AnimatedBackground weatherCode={0} />
        <AlertCircle className="w-12 h-12 text-rose-500 dark:text-rose-400" />
        <p className="text-slate-800 dark:text-white">{error}</p>
        <button
          type="button"
          onClick={() => loadWeather(TEHRAN_DEFAULT)}
          className="px-4 py-2 rounded-xl bg-white/90 dark:bg-white/20 text-slate-800 dark:text-white hover:bg-white dark:hover:bg-white/30 shadow-lg"
        >
          تلاش مجدد
        </button>
      </div>
    );
  }

  if (!weather || !location) return null;

  const code = WEATHER_CODES[weather.current.weather_code] ?? { label: "—", icon: "cloud" };
  const displayTemp = Math.round(toDisplayTemp(weather.current.temperature, unit));

  return (
    <div className="min-h-screen" dir="rtl">
      <AnimatedBackground weatherCode={weather.current.weather_code} />
      <div className="relative z-10 max-w-4xl mx-auto px-4 py-6">
        <Header />
        <div className="flex flex-col gap-4 mb-6">
          <CitySearch onSelect={handleSelectCity} placeholder="جستجوی شهر..." />
          <FavoritesList onSelect={handleSelectCity} />
        </div>
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <span className="flex items-center gap-2 text-slate-800 dark:text-white/90">
            <MapPin className="w-5 h-5 text-sky-500 dark:text-sky-400" />
            {location.name}
            {location.country && `، ${location.country}`}
          </span>
          <AddToFavorites
            name={location.name}
            lat={location.latitude}
            lon={location.longitude}
            country={location.country}
          />
        </div>
        <div className="grid gap-6">
          <CurrentWeather data={weather} />
          <div className="grid md:grid-cols-2 gap-6">
            <Chart24Hours data={weather} />
            <SocialShare
              city={location.name}
              temp={displayTemp}
              unit={tempSuffix(unit)}
              condition={code.label}
            />
          </div>
          <Forecast7Days data={weather} />
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <ThemeProvider>
      <UnitProvider>
        <FavoritesProvider>
          <WeatherContent />
        </FavoritesProvider>
      </UnitProvider>
    </ThemeProvider>
  );
}
