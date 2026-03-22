import type { DailyForecastEntry } from "../types/weather";
import { formatDayShort, formatDate, formatTemp } from "../lib/utils";
import { WeatherIcon } from "./WeatherIcon";
import { Droplets } from "lucide-react";

interface Props {
  daily: DailyForecastEntry[];
  isLoading: boolean;
}

export function DailyForecast({ daily, isLoading }: Props) {
  if (isLoading) {
    return (
      <div className="weather-card p-6">
        <div className="mb-4 h-5 w-36 rounded bg-slate-800" />
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="mb-3 h-10 animate-pulse rounded-lg bg-slate-800" />
        ))}
      </div>
    );
  }

  if (daily.length === 0) return null;

  // Find the global min/max across all days so we can render a proportional bar
  const globalMin = Math.min(...daily.map((d) => d.temp_min));
  const globalMax = Math.max(...daily.map((d) => d.temp_max));
  const range = globalMax - globalMin || 1;

  return (
    <div className="weather-card p-6">
      <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-400">
        {daily.length}-Day Forecast
      </h3>

      <ul className="space-y-2">
        {daily.map((day, idx) => {
          const leftPct = ((day.temp_min - globalMin) / range) * 100;
          const widthPct = ((day.temp_max - day.temp_min) / range) * 100;

          return (
            <li
              key={day.dt}
              className="flex items-center gap-3 rounded-lg px-3 py-2 transition-colors hover:bg-slate-800/50"
            >
              {/* Day name */}
              <span className="w-10 shrink-0 text-sm font-medium text-slate-300">
                {idx === 0 ? "Today" : formatDayShort(day.dt)}
              </span>

              {/* Icon */}
              <WeatherIcon code={day.weather.icon} size={22} className="shrink-0" />

              {/* Precip chance */}
              <span className="flex w-10 items-center justify-end gap-0.5 text-xs text-sky-400">
                {day.pop > 0 && (
                  <>
                    <Droplets size={10} />
                    {Math.round(day.pop * 100)}%
                  </>
                )}
              </span>

              {/* Min temp */}
              <span className="w-9 text-right text-sm text-slate-500">
                {formatTemp(day.temp_min)}
              </span>

              {/* Temperature range bar */}
              <div className="relative mx-1 h-1.5 flex-1 rounded-full bg-slate-800">
                <div
                  className="absolute h-full rounded-full bg-gradient-to-r from-sky-400 to-amber-400"
                  style={{ left: `${leftPct}%`, width: `${Math.max(widthPct, 4)}%` }}
                />
              </div>

              {/* Max temp */}
              <span className="w-9 text-sm font-medium text-slate-200">
                {formatTemp(day.temp_max)}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
