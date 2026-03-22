import { Droplets, Wind, Eye, Gauge, Thermometer } from "lucide-react";
import type { CurrentWeatherData } from "../types/weather";
import { formatTemp, windDirection } from "../lib/utils";
import { WeatherIcon } from "./WeatherIcon";

interface Props {
  data: CurrentWeatherData | null;
  cityName: string;
  isLoading: boolean;
}

function StatCard({ icon: Icon, label, value }: { icon: typeof Wind; label: string; value: string }) {
  return (
    <div className="flex items-center gap-3 rounded-xl bg-slate-800/50 px-4 py-3">
      <Icon className="h-5 w-5 shrink-0 text-sky-400/70" />
      <div>
        <p className="text-xs text-slate-500">{label}</p>
        <p className="text-sm font-medium text-slate-200">{value}</p>
      </div>
    </div>
  );
}

export function CurrentWeather({ data, cityName, isLoading }: Props) {
  if (isLoading || !data) {
    return (
      <div className="weather-card animate-pulse p-8">
        <div className="h-8 w-48 rounded bg-slate-800" />
        <div className="mt-4 h-24 w-40 rounded bg-slate-800" />
      </div>
    );
  }

  return (
    <div className="weather-card p-8">
      {/* City + description */}
      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-slate-100">{cityName}</h2>
          <p className="capitalize text-slate-400">{data.weather.description}</p>
        </div>
        <WeatherIcon code={data.weather.icon} size={64} />
      </div>

      {/* Large temperature */}
      <div className="mt-4 flex items-end gap-4">
        <span className="temp-gradient text-8xl font-extrabold leading-none tracking-tighter">
          {formatTemp(data.temp)}
        </span>
        <div className="mb-2 text-slate-400">
          <p className="text-sm">
            Feels like <span className="text-slate-200">{formatTemp(data.feels_like)}</span>
          </p>
          <p className="text-sm">
            H: {formatTemp(data.temp_max)} &middot; L: {formatTemp(data.temp_min)}
          </p>
        </div>
      </div>

      {/* Stat cards */}
      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatCard
          icon={Droplets}
          label="Humidity"
          value={`${data.humidity}%`}
        />
        <StatCard
          icon={Wind}
          label="Wind"
          value={`${data.wind_speed.toFixed(1)} m/s ${windDirection(data.wind_deg)}`}
        />
        <StatCard
          icon={Eye}
          label="Visibility"
          value={`${(data.visibility / 1000).toFixed(1)} km`}
        />
        <StatCard
          icon={Gauge}
          label="Pressure"
          value={`${data.pressure} hPa`}
        />
      </div>
    </div>
  );
}
