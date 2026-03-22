/**
 * Temperature conversion & formatting helpers.
 */

/** Celsius to Fahrenheit */
export function cToF(c: number): number {
  return (c * 9) / 5 + 32;
}

/** Round a temperature for display */
export function roundTemp(t: number): string {
  return Math.round(t).toString();
}

/** Format temperature with degree symbol (metric) */
export function formatTemp(t: number): string {
  return `${Math.round(t)}°`;
}

/**
 * Date / time formatting helpers.
 * All times from OWM are Unix seconds (UTC). We convert using the
 * timezone offset the API provides (seconds east of UTC).
 */

/** Return a Date shifted by the city's UTC offset so `.getHours()` etc. give local time. */
function localDate(unixSec: number, tzOffsetSec: number): Date {
  // JS Date works in the browser's local tz. We neutralize that
  // by adding the city offset and subtracting the browser offset.
  const utcMs = unixSec * 1000;
  const d = new Date(utcMs);
  const browserOffsetMs = d.getTimezoneOffset() * 60_000;
  return new Date(utcMs + browserOffsetMs + tzOffsetSec * 1000);
}

/** "14:00" style */
export function formatTime(unixSec: number, tzOffsetSec = 0): string {
  const d = localDate(unixSec, tzOffsetSec);
  return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false });
}

/** "3 PM" style */
export function formatHour(unixSec: number, tzOffsetSec = 0): string {
  const d = localDate(unixSec, tzOffsetSec);
  return d.toLocaleTimeString([], { hour: "numeric", hour12: true });
}

/** "Mon" style */
export function formatDayShort(unixSec: number, tzOffsetSec = 0): string {
  const d = localDate(unixSec, tzOffsetSec);
  return d.toLocaleDateString([], { weekday: "short" });
}

/** "Monday" style */
export function formatDayLong(unixSec: number, tzOffsetSec = 0): string {
  const d = localDate(unixSec, tzOffsetSec);
  return d.toLocaleDateString([], { weekday: "long" });
}

/** "Mar 21" style */
export function formatDate(unixSec: number, tzOffsetSec = 0): string {
  const d = localDate(unixSec, tzOffsetSec);
  return d.toLocaleDateString([], { month: "short", day: "numeric" });
}

/**
 * Wind direction from degrees to compass label.
 */
export function windDirection(deg: number): string {
  const dirs = ["N", "NNE", "NE", "ENE", "E", "ESE", "SE", "SSE", "S", "SSW", "SW", "WSW", "W", "WNW", "NW", "NNW"];
  return dirs[Math.round(deg / 22.5) % 16]!;
}

/**
 * UV index category.
 */
export function uvCategory(uvi: number): { label: string; color: string } {
  if (uvi <= 2) return { label: "Low", color: "#22c55e" };
  if (uvi <= 5) return { label: "Moderate", color: "#eab308" };
  if (uvi <= 7) return { label: "High", color: "#f97316" };
  if (uvi <= 10) return { label: "Very High", color: "#ef4444" };
  return { label: "Extreme", color: "#a855f7" };
}

/**
 * Returns a fraction 0-1 representing how far between sunrise and sunset
 * the current time is. Values outside 0-1 mean nighttime.
 */
export function sunProgress(sunrise: number, sunset: number, now?: number): number {
  const current = now ?? Math.floor(Date.now() / 1000);
  if (current <= sunrise) return 0;
  if (current >= sunset) return 1;
  return (current - sunrise) / (sunset - sunrise);
}
