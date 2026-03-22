import { uvCategory } from "../lib/utils";

interface Props {
  uvi?: number;
  isLoading: boolean;
}

/**
 * Semicircular gauge for UV index with color-coded arc.
 */
export function UVIndex({ uvi, isLoading }: Props) {
  if (isLoading) {
    return (
      <div className="weather-card flex flex-col items-center p-6">
        <div className="mb-3 h-4 w-20 rounded bg-slate-800" />
        <div className="h-20 w-32 animate-pulse rounded bg-slate-800" />
      </div>
    );
  }

  const value = uvi ?? 0;
  const { label, color } = uvCategory(value);

  // The arc spans 180 degrees. We map UV 0-12+ to a rotation.
  const clamped = Math.min(value, 12);
  const angle = (clamped / 12) * 180; // 0 to 180

  // SVG arc path from -90 to +90 degrees (semicircle)
  const radius = 50;
  const cx = 60;
  const cy = 60;

  // Needle endpoint
  const needleAngle = (-90 + angle) * (Math.PI / 180);
  const nx = cx + (radius - 6) * Math.cos(needleAngle);
  const ny = cy + (radius - 6) * Math.sin(needleAngle);

  return (
    <div className="weather-card flex flex-col items-center p-6">
      <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-slate-400">
        UV Index
      </h3>

      <svg viewBox="0 0 120 75" className="w-32">
        {/* Background arc */}
        <path
          d="M 10 60 A 50 50 0 0 1 110 60"
          fill="none"
          stroke="#1e293b"
          strokeWidth="8"
          strokeLinecap="round"
        />

        {/* Gradient colored arc segments */}
        <defs>
          <linearGradient id="uv-gradient" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#22c55e" />
            <stop offset="33%" stopColor="#eab308" />
            <stop offset="60%" stopColor="#f97316" />
            <stop offset="85%" stopColor="#ef4444" />
            <stop offset="100%" stopColor="#a855f7" />
          </linearGradient>
        </defs>
        <path
          d="M 10 60 A 50 50 0 0 1 110 60"
          fill="none"
          stroke="url(#uv-gradient)"
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray="157"
          strokeDashoffset={157 - (angle / 180) * 157}
        />

        {/* Needle */}
        <line
          x1={cx}
          y1={cy}
          x2={nx}
          y2={ny}
          stroke={color}
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <circle cx={cx} cy={cy} r="3" fill={color} />
      </svg>

      {/* Value */}
      <p className="mt-1 text-3xl font-bold" style={{ color }}>
        {value.toFixed(0)}
      </p>
      <p className="text-sm text-slate-400">{label}</p>
    </div>
  );
}
