import type { HourlyForecastEntry } from "../types/weather";
import { formatHour, formatTemp } from "../lib/utils";
import { WeatherIcon } from "./WeatherIcon";
import { Droplets } from "lucide-react";

interface Props {
  hourly: HourlyForecastEntry[];
  isLoading: boolean;
}

export function HourlyForecast({ hourly, isLoading }: Props) {
  if (isLoading) {
    return (
      <div className="weather-card p-6">
        <div className="mb-4 h-5 w-36 rounded bg-slate-800" />
        <div className="flex gap-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="h-28 w-20 shrink-0 animate-pulse rounded-xl bg-slate-800" />
          ))}
        </div>
      </div>
    );
  }

  if (hourly.length === 0) return null;

  return (
    <div className="weather-card p-6">
      <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-400">
        3-Hour Forecast
      </h3>

      <div className="hide-scrollbar flex gap-3 overflow-x-auto pb-2">
        {hourly.map((entry, idx) => (
          <div
            key={entry.dt}
            className="flex shrink-0 flex-col items-center gap-2 rounded-xl bg-slate-800/40 px-4 py-3 transition-colors hover:bg-slate-700/40"
          >
            <span className="text-xs text-slate-400">
              {idx === 0 ? "Now" : formatHour(entry.dt)}
            </span>
            <WeatherIcon code={entry.weather.icon} size={28} />
            <span className="text-sm font-semibold text-slate-100">
              {formatTemp(entry.temp)}
            </span>
            {entry.pop > 0 && (
              <span className="flex items-center gap-1 text-xs text-sky-400">
                <Droplets size={10} />
                {Math.round(entry.pop * 100)}%
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
