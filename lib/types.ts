// Geocoding
export interface GeoLocation {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  elevation?: number;
  country_code: string;
  country: string;
  timezone: string;
  admin1?: string;
}

// Current weather from Open-Meteo
export interface CurrentWeather {
  temperature: number;
  relative_humidity_2m: number;
  apparent_temperature: number;
  precipitation: number;
  weather_code: number;
  cloud_cover: number;
  pressure_msl: number;
  wind_speed_10m: number;
  wind_direction_10m: number;
  is_day: number;
}

// Daily forecast
export interface DailyForecast {
  time: string[];
  weather_code: number[];
  temperature_2m_max: number[];
  temperature_2m_min: number[];
  sunrise: string[];
  sunset: string[];
  precipitation_sum?: number[];
}

// Hourly forecast (for 24h chart)
export interface HourlyForecast {
  time: string[];
  temperature_2m: number[];
  precipitation_probability?: number[];
}

// Full weather response
export interface WeatherData {
  latitude: number;
  longitude: number;
  timezone: string;
  current: CurrentWeather;
  daily: DailyForecast;
  hourly: HourlyForecast;
}

// Weather code to condition mapping (WMO codes)
export const WEATHER_CODES: Record<number, { label: string; icon: string }> = {
  0: { label: "صاف", icon: "sun" },
  1: { label: "عمدتاً صاف", icon: "sun" },
  2: { label: "نیمه ابری", icon: "cloud-sun" },
  3: { label: "ابری", icon: "cloud" },
  45: { label: "مه", icon: "cloud-fog" },
  48: { label: "مه یخ‌زده", icon: "cloud-fog" },
  51: { label: "نمنم", icon: "cloud-rain" },
  53: { label: "نمنم", icon: "cloud-rain" },
  55: { label: "نمنم شدید", icon: "cloud-rain" },
  61: { label: "باران خفیف", icon: "cloud-rain" },
  63: { label: "باران", icon: "cloud-rain" },
  65: { label: "باران شدید", icon: "cloud-rain" },
  66: { label: "باران یخ‌زده", icon: "cloud-snow" },
  67: { label: "باران یخ‌زده شدید", icon: "cloud-snow" },
  71: { label: "برف خفیف", icon: "cloud-snow" },
  73: { label: "برف", icon: "cloud-snow" },
  75: { label: "برف شدید", icon: "cloud-snow" },
  77: { label: "دانه برف", icon: "cloud-snow" },
  80: { label: "رگبار خفیف", icon: "cloud-rain" },
  81: { label: "رگبار", icon: "cloud-rain" },
  82: { label: "رگبار شدید", icon: "cloud-rain" },
  85: { label: "رگبار برف خفیف", icon: "cloud-snow" },
  86: { label: "رگبار برف شدید", icon: "cloud-snow" },
  95: { label: "طوفان", icon: "cloud-lightning" },
  96: { label: "طوفان با تگرگ", icon: "cloud-lightning" },
  99: { label: "طوفان شدید با تگرگ", icon: "cloud-lightning" },
};
