import { Sunrise, Sunset } from "lucide-react";
import { formatTime, sunProgress } from "../lib/utils";

interface Props {
  sunrise?: number;
  sunset?: number;
  timezone?: number;
  isLoading: boolean;
}

/**
 * Visual arc showing sun position between sunrise and sunset.
 */
export function SunriseSunset({ sunrise, sunset, timezone, isLoading }: Props) {
  if (isLoading || sunrise == null || sunset == null) {
    return (
      <div className="weather-card flex flex-col items-center p-6">
        <div className="mb-3 h-4 w-32 rounded bg-slate-800" />
        <div className="h-20 w-40 animate-pulse rounded bg-slate-800" />
      </div>
    );
  }

  const tz = timezone ?? 0;
  const progress = sunProgress(sunrise, sunset);
  const isDay = progress > 0 && progress < 1;

  // Arc geometry (semicircle from left to right)
  const width = 140;
  const height = 70;
  const padX = 10;
  const padY = 10;
  const arcW = width - 2 * padX;
  const arcH = height - padY;
  const cx = width / 2;
  const rx = arcW / 2;
  const ry = arcH;

  // Sun position along the arc (angle from PI to 0)
  const clampedProgress = Math.max(0, Math.min(1, progress));
  const theta = Math.PI * (1 - clampedProgress);
  const sunX = cx + rx * Math.cos(theta);
  const sunY = height - padY + 2 - ry * Math.sin(theta);

  return (
    <div className="weather-card flex flex-col items-center p-6">
      <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-slate-400">
        Sunrise &amp; Sunset
      </h3>

      <svg viewBox={`0 0 ${width} ${height + 10}`} className="w-40">
        {/* Horizon line */}
        <line
          x1={padX}
          y1={height - padY + 2}
          x2={width - padX}
          y2={height - padY + 2}
          stroke="#334155"
          strokeWidth="1"
          strokeDasharray="3 3"
        />

        {/* Full arc (background) */}
        <ellipse
          cx={cx}
          cy={height - padY + 2}
          rx={rx}
          ry={ry}
          fill="none"
          stroke="#1e293b"
          strokeWidth="2"
          clipPath="url(#topHalf)"
        />

        <defs>
          <clipPath id="topHalf">
            <rect x="0" y="0" width={width} height={height - padY + 2} />
          </clipPath>
        </defs>

        {/* Traveled arc (golden) */}
        {isDay && (
          <ellipse
            cx={cx}
            cy={height - padY + 2}
            rx={rx}
            ry={ry}
            fill="none"
            stroke="#f59e0b"
            strokeWidth="2.5"
            strokeDasharray={`${clampedProgress * Math.PI * rx} ${Math.PI * rx}`}
            strokeDashoffset="0"
            clipPath="url(#topHalf)"
            className="sun-arc-animated"
            style={{ transformOrigin: `${cx}px ${height - padY + 2}px` }}
          />
        )}

        {/* Sun dot */}
        {isDay && (
          <>
            <circle cx={sunX} cy={sunY} r="8" fill="#f59e0b" opacity="0.2" />
            <circle cx={sunX} cy={sunY} r="4" fill="#fbbf24" />
          </>
        )}
      </svg>

      {/* Times */}
      <div className="mt-2 flex w-full items-center justify-between px-2">
        <div className="flex items-center gap-1.5 text-xs text-amber-400/80">
          <Sunrise size={14} />
          <span>{formatTime(sunrise, tz)}</span>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-orange-400/80">
          <Sunset size={14} />
          <span>{formatTime(sunset, tz)}</span>
        </div>
      </div>

      {/* Day length */}
      <p className="mt-1 text-xs text-slate-500">
        {(() => {
          const diff = sunset - sunrise;
          const h = Math.floor(diff / 3600);
          const m = Math.floor((diff % 3600) / 60);
          return `${h}h ${m}m of daylight`;
        })()}
      </p>
    </div>
  );
}
