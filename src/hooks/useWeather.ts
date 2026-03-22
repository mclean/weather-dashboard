import { useEffect, useState, useRef } from "react";
import { fetchCurrentWeather, fetchForecast } from "../lib/api";
import type {
  Coordinates,
  CurrentWeatherData,
  HourlyForecastEntry,
  DailyForecastEntry,
} from "../types/weather";

interface UseWeatherResult {
  current: CurrentWeatherData | null;
  hourly: HourlyForecastEntry[];
  daily: DailyForecastEntry[];
  isLoading: boolean;
  error: string | null;
}

/**
 * Fetches current weather + forecast whenever coordinates change.
 * Polls every 10 minutes to keep data fresh.
 */
export function useWeather(coordinates: Coordinates | null): UseWeatherResult {
  const [current, setCurrent] = useState<CurrentWeatherData | null>(null);
  const [hourly, setHourly] = useState<HourlyForecastEntry[]>([]);
  const [daily, setDaily] = useState<DailyForecastEntry[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!coordinates) return;

    const load = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const [currentData, forecastData] = await Promise.all([
          fetchCurrentWeather(coordinates.lat, coordinates.lon),
          fetchForecast(coordinates.lat, coordinates.lon),
        ]);

        setCurrent(currentData);
        setHourly(forecastData.hourly);
        setDaily(forecastData.daily);
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "Failed to fetch weather data";
        setError(message);
      } finally {
        setIsLoading(false);
      }
    };

    load();

    // Refresh every 10 minutes
    intervalRef.current = setInterval(load, 10 * 60 * 1000);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [coordinates?.lat, coordinates?.lon]);

  return { current, hourly, daily, isLoading, error };
}
