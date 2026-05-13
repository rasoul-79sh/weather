const FAVORITES_KEY = "weather-favorites";
const THEME_KEY = "weather-theme";
const UNIT_KEY = "weather-unit";

export type StoredCity = { name: string; lat: number; lon: number; country: string };

export function getFavorites(): StoredCity[] {
  if (typeof window === "undefined") return [];
  try {
    const s = localStorage.getItem(FAVORITES_KEY);
    return s ? JSON.parse(s) : [];
  } catch {
    return [];
  }
}

export function saveFavorites(cities: StoredCity[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(cities));
}

export function addFavorite(city: StoredCity) {
  const list = getFavorites();
  if (list.some((c) => c.lat === city.lat && c.lon === city.lon)) return;
  saveFavorites([...list, city]);
}

export function removeFavorite(lat: number, lon: number) {
  saveFavorites(getFavorites().filter((c) => !(c.lat === lat && c.lon === lon)));
}

export function isFavorite(lat: number, lon: number): boolean {
  return getFavorites().some((c) => c.lat === lat && c.lon === lon);
}

export type Theme = "light" | "dark" | "system";

export function getStoredTheme(): Theme {
  if (typeof window === "undefined") return "system";
  return (localStorage.getItem(THEME_KEY) as Theme) || "system";
}

export function setStoredTheme(theme: Theme) {
  if (typeof window === "undefined") return;
  localStorage.setItem(THEME_KEY, theme);
}

export type TempUnit = "c" | "f";

export function getStoredUnit(): TempUnit {
  if (typeof window === "undefined") return "c";
  return (localStorage.getItem(UNIT_KEY) as TempUnit) || "c";
}

export function setStoredUnit(unit: TempUnit) {
  if (typeof window === "undefined") return;
  localStorage.setItem(UNIT_KEY, unit);
}
