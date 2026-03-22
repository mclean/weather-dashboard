import axios from "axios";
import type {
  CurrentWeatherData,
  HourlyForecastEntry,
  DailyForecastEntry,
  GeocodingResult,
  WeatherCondition,
} from "../types/weather";

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY as string;
const BASE = "https://api.openweathermap.org";

const owm = axios.create({ baseURL: BASE });

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function mapCondition(arr: Array<{ id: number; main: string; description: string; icon: string }>): WeatherCondition {
  const c = arr[0]!;
  return { id: c.id, main: c.main, description: c.description, icon: c.icon };
}

// ---------------------------------------------------------------------------
// Current weather  (free tier: /data/2.5/weather)
// ---------------------------------------------------------------------------

export async function fetchCurrentWeather(
  lat: number,
  lon: number,
): Promise<CurrentWeatherData> {
  const { data } = await owm.get("/data/2.5/weather", {
    params: { lat, lon, units: "metric", appid: API_KEY },
  });

  return {
    name: data.name,
    temp: data.main.temp,
    feels_like: data.main.feels_like,
    temp_min: data.main.temp_min,
    temp_max: data.main.temp_max,
    humidity: data.main.humidity,
    pressure: data.main.pressure,
    wind_speed: data.wind.speed,
    wind_deg: data.wind.deg,
    visibility: data.visibility,
    clouds: data.clouds.all,
    uvi: 0, // not available on free tier; filled from forecast if possible
    sunrise: data.sys.sunrise,
    sunset: data.sys.sunset,
    timezone: data.timezone,
    weather: mapCondition(data.weather),
  };
}

// ---------------------------------------------------------------------------
// 5-day / 3-hour forecast  (free tier: /data/2.5/forecast)
// We transform these into hourly-style entries (3 h resolution) and derive
// a daily summary so the dashboard works without a OneCall subscription.
// ---------------------------------------------------------------------------

interface RawForecastEntry {
  dt: number;
  main: {
    temp: number;
    feels_like: number;
    temp_min: number;
    temp_max: number;
    humidity: number;
  };
  weather: Array<{ id: number; main: string; description: string; icon: string }>;
  wind: { speed: number; deg: number };
  pop: number;
  visibility: number;
  clouds: { all: number };
}

export async function fetchForecast(
  lat: number,
  lon: number,
): Promise<{ hourly: HourlyForecastEntry[]; daily: DailyForecastEntry[] }> {
  const { data } = await owm.get("/data/2.5/forecast", {
    params: { lat, lon, units: "metric", appid: API_KEY },
  });

  const list: RawForecastEntry[] = data.list;

  // --- Hourly (actually 3-hourly, take first 24 entries = 3 days) ---
  const hourly: HourlyForecastEntry[] = list.slice(0, 24).map((e) => ({
    dt: e.dt,
    temp: e.main.temp,
    feels_like: e.main.feels_like,
    humidity: e.main.humidity,
    wind_speed: e.wind.speed,
    pop: e.pop,
    weather: mapCondition(e.weather),
  }));

  // --- Daily aggregation (group by calendar day, UTC offset from city) ---
  const tzOffset = data.city.timezone as number; // seconds
  const buckets = new Map<
    string,
    { temps: number[]; pops: number[]; humidities: number[]; winds: number[]; weathers: WeatherCondition[]; dt: number }
  >();

  for (const e of list) {
    const localDate = new Date((e.dt + tzOffset) * 1000);
    const key = localDate.toISOString().slice(0, 10);
    let bucket = buckets.get(key);
    if (!bucket) {
      bucket = { temps: [], pops: [], humidities: [], winds: [], weathers: [], dt: e.dt };
      buckets.set(key, bucket);
    }
    bucket.temps.push(e.main.temp);
    bucket.pops.push(e.pop);
    bucket.humidities.push(e.main.humidity);
    bucket.winds.push(e.wind.speed);
    bucket.weathers.push(mapCondition(e.weather));
  }

  const daily: DailyForecastEntry[] = Array.from(buckets.values())
    .slice(0, 7)
    .map((b) => ({
      dt: b.dt,
      temp_min: Math.min(...b.temps),
      temp_max: Math.max(...b.temps),
      humidity: Math.round(b.humidities.reduce((a, v) => a + v, 0) / b.humidities.length),
      wind_speed: Math.max(...b.winds),
      pop: Math.max(...b.pops),
      uvi: 0,
      sunrise: 0,
      sunset: 0,
      weather: b.weathers[Math.floor(b.weathers.length / 2)]!, // mid-day condition
    }));

  return { hourly, daily };
}

// ---------------------------------------------------------------------------
// Geocoding (city search)
// ---------------------------------------------------------------------------

export async function searchCities(query: string): Promise<GeocodingResult[]> {
  if (!query.trim()) return [];
  const { data } = await owm.get("/geo/1.0/direct", {
    params: { q: query, limit: 5, appid: API_KEY },
  });
  return data as GeocodingResult[];
}
