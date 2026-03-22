/** Latitude / longitude pair used throughout the app. */
export interface Coordinates {
  lat: number;
  lon: number;
}

/** Minimal representation of the weather condition block from OWM. */
export interface WeatherCondition {
  id: number;
  main: string;
  description: string;
  icon: string;
}

/** Current weather data (assembled from OWM Current + OneCall). */
export interface CurrentWeatherData {
  name: string;
  temp: number;
  feels_like: number;
  temp_min: number;
  temp_max: number;
  humidity: number;
  pressure: number;
  wind_speed: number;
  wind_deg: number;
  visibility: number;
  clouds: number;
  uvi: number;
  sunrise: number;
  sunset: number;
  timezone: number;
  weather: WeatherCondition;
}

/** One entry in the hourly forecast list. */
export interface HourlyForecastEntry {
  dt: number;
  temp: number;
  feels_like: number;
  humidity: number;
  wind_speed: number;
  pop: number; // probability of precipitation 0-1
  weather: WeatherCondition;
}

/** One entry in the 7-day daily forecast. */
export interface DailyForecastEntry {
  dt: number;
  temp_min: number;
  temp_max: number;
  humidity: number;
  wind_speed: number;
  pop: number;
  uvi: number;
  sunrise: number;
  sunset: number;
  weather: WeatherCondition;
}

/** City result from OWM Geocoding API. */
export interface GeocodingResult {
  name: string;
  local_names?: Record<string, string>;
  lat: number;
  lon: number;
  country: string;
  state?: string;
}
