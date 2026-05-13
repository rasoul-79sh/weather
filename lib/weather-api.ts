import type { GeoLocation, WeatherData } from "./types";

const GEOCODING_URL = "https://geocoding-api.open-meteo.com/v1/search";
const FORECAST_URL = "https://api.open-meteo.com/v1/forecast";

export async function searchCities(query: string): Promise<GeoLocation[]> {
  if (!query || query.trim().length < 2) return [];
  const res = await fetch(
    `${GEOCODING_URL}?name=${encodeURIComponent(query.trim())}&count=10`
  );
  const data = await res.json();
  return data.results ?? [];
}

export async function getWeather(
  lat: number,
  lon: number,
  timezone: string = "auto"
): Promise<WeatherData> {
  const params = new URLSearchParams({
    latitude: String(lat),
    longitude: String(lon),
    timezone: timezone === "auto" ? "Asia/Tehran" : timezone,
    current:
      "temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,cloud_cover,pressure_msl,wind_speed_10m,wind_direction_10m,is_day",
    daily:
      "weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,precipitation_sum",
    hourly: "temperature_2m,precipitation_probability",
    forecast_days: "8",
  });
  const res = await fetch(`${FORECAST_URL}?${params}`);
  if (!res.ok) throw new Error("خطا در دریافت اطلاعات آب و هوا");
  const data = await res.json();
  return {
    latitude: data.latitude,
    longitude: data.longitude,
    timezone: data.timezone,
    current: data.current,
    daily: data.daily,
    hourly: data.hourly,
  };
}

// Next 24 hours from hourly data
export function getNext24Hours(weather: WeatherData): { time: string; temp: number }[] {
  const now = new Date();
  const startIdx = weather.hourly.time.findIndex((t) => new Date(t) >= now);
  const from = startIdx >= 0 ? startIdx : 0;
  return weather.hourly.time
    .slice(from, from + 24)
    .map((time, i) => ({
      time,
      temp: weather.hourly.temperature_2m[from + i],
    }));
}
