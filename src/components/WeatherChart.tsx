import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  type TooltipProps,
} from "recharts";
import type { HourlyForecastEntry } from "../types/weather";
import { formatHour, formatTemp } from "../lib/utils";

interface Props {
  hourly: HourlyForecastEntry[];
  isLoading: boolean;
}

interface ChartPoint {
  time: string;
  temp: number;
  precip: number;
}

function CustomTooltip({ active, payload }: TooltipProps<number, string>) {
  if (!active || !payload?.length) return null;
  const d = payload[0]!;
  const precip = payload[1];

  return (
    <div className="rounded-lg border border-slate-700 bg-slate-900/95 px-3 py-2 text-xs shadow-xl">
      <p className="font-medium text-slate-200">{d.payload.time}</p>
      <p className="text-sky-400">Temp: {formatTemp(d.value as number)}</p>
      {precip && (precip.value as number) > 0 && (
        <p className="text-blue-400">Rain: {Math.round((precip.value as number) * 100)}%</p>
      )}
    </div>
  );
}

export function WeatherChart({ hourly, isLoading }: Props) {
  if (isLoading) {
    return (
      <div className="weather-card p-6">
        <div className="mb-4 h-5 w-48 rounded bg-slate-800" />
        <div className="h-52 animate-pulse rounded-xl bg-slate-800" />
      </div>
    );
  }

  if (hourly.length === 0) return null;

  const data: ChartPoint[] = hourly.map((e, i) => ({
    time: i === 0 ? "Now" : formatHour(e.dt),
    temp: Math.round(e.temp * 10) / 10,
    precip: e.pop,
  }));

  return (
    <div className="weather-card p-6">
      <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-400">
        Temperature &amp; Precipitation
      </h3>

      <div className="h-56">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="tempGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#38bdf8" stopOpacity={0.4} />
                <stop offset="100%" stopColor="#38bdf8" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="precipGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#60a5fa" stopOpacity={0.3} />
                <stop offset="100%" stopColor="#60a5fa" stopOpacity={0} />
              </linearGradient>
            </defs>

            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />

            <XAxis
              dataKey="time"
              tick={{ fill: "#64748b", fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              yAxisId="temp"
              tick={{ fill: "#64748b", fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v: number) => `${v}°`}
            />
            <YAxis
              yAxisId="precip"
              orientation="right"
              domain={[0, 1]}
              hide
            />

            <Tooltip content={<CustomTooltip />} />

            <Area
              yAxisId="temp"
              type="monotone"
              dataKey="temp"
              stroke="#38bdf8"
              strokeWidth={2}
              fill="url(#tempGrad)"
            />
            <Area
              yAxisId="precip"
              type="stepAfter"
              dataKey="precip"
              stroke="#60a5fa"
              strokeWidth={1}
              fill="url(#precipGrad)"
              strokeDasharray="4 2"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-2 flex items-center gap-6 text-xs text-slate-500">
        <span className="flex items-center gap-1.5">
          <span className="inline-block h-2 w-2 rounded-full bg-sky-400" /> Temperature
        </span>
        <span className="flex items-center gap-1.5">
          <span className="inline-block h-2 w-2 rounded-full bg-blue-400" /> Precipitation
        </span>
      </div>
    </div>
  );
}
