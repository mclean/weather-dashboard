import {
  Sun,
  Moon,
  Cloud,
  CloudSun,
  CloudMoon,
  CloudRain,
  CloudDrizzle,
  CloudSnow,
  CloudLightning,
  CloudFog,
  Wind,
  type LucideProps,
} from "lucide-react";
import type { FC } from "react";

/**
 * Maps an OpenWeatherMap icon code (e.g. "01d", "10n") to a Lucide icon.
 */

const iconMap: Record<string, FC<LucideProps>> = {
  "01d": Sun,
  "01n": Moon,
  "02d": CloudSun,
  "02n": CloudMoon,
  "03d": Cloud,
  "03n": Cloud,
  "04d": Cloud,
  "04n": Cloud,
  "09d": CloudDrizzle,
  "09n": CloudDrizzle,
  "10d": CloudRain,
  "10n": CloudRain,
  "11d": CloudLightning,
  "11n": CloudLightning,
  "13d": CloudSnow,
  "13n": CloudSnow,
  "50d": CloudFog,
  "50n": CloudFog,
};

const colorMap: Record<string, string> = {
  "01d": "text-amber-400",
  "01n": "text-indigo-300",
  "02d": "text-amber-300",
  "02n": "text-indigo-300",
  "03d": "text-slate-400",
  "03n": "text-slate-400",
  "04d": "text-slate-500",
  "04n": "text-slate-500",
  "09d": "text-sky-400",
  "09n": "text-sky-400",
  "10d": "text-blue-400",
  "10n": "text-blue-400",
  "11d": "text-yellow-300",
  "11n": "text-yellow-300",
  "13d": "text-cyan-200",
  "13n": "text-cyan-200",
  "50d": "text-slate-400",
  "50n": "text-slate-400",
};

interface WeatherIconProps {
  code: string;
  size?: number;
  className?: string;
}

export function WeatherIcon({ code, size = 24, className = "" }: WeatherIconProps) {
  const Icon = iconMap[code] ?? Wind;
  const color = colorMap[code] ?? "text-slate-400";

  return <Icon size={size} className={`${color} ${className}`} />;
}
