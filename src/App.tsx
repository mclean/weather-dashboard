import { useState, useEffect } from "react";
import { SearchBar } from "./components/SearchBar";
import { CurrentWeather } from "./components/CurrentWeather";
import { HourlyForecast } from "./components/HourlyForecast";
import { DailyForecast } from "./components/DailyForecast";
import { WeatherChart } from "./components/WeatherChart";
import { UVIndex } from "./components/UVIndex";
import { SunriseSunset } from "./components/SunriseSunset";
import { useWeather } from "./hooks/useWeather";
import { useGeolocation } from "./hooks/useGeolocation";
import type { Coordinates } from "./types/weather";
import { CloudRain } from "lucide-react";

export default function App() {
  const [coordinates, setCoordinates] = useState<Coordinates | null>(null);
  const [cityName, setCityName] = useState<string>("Loading...");
  const geolocation = useGeolocation();
  const { current, hourly, daily, isLoading, error } = useWeather(coordinates);

  // Use browser geolocation as the default location
  useEffect(() => {
    if (geolocation.coordinates && !coordinates) {
      setCoordinates(geolocation.coordinates);
      setCityName("My Location");
    }
  }, [geolocation.coordinates, coordinates]);

  const handleCitySelect = (lat: number, lon: number, name: string) => {
    setCoordinates({ lat, lon });
    setCityName(name);
  };

  // Update city name from weather response when using geolocation
  useEffect(() => {
    if (current?.name && cityName === "My Location") {
      setCityName(current.name);
    }
  }, [current?.name, cityName]);

  return (
    <div className="min-h-screen px-4 py-6 md:px-8 lg:px-12">
      {/* Header */}
      <header className="mx-auto mb-8 flex max-w-7xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <CloudRain className="h-8 w-8 text-sky-400" />
          <h1 className="text-2xl font-bold tracking-tight text-slate-100">
            Weather Dashboard
          </h1>
        </div>
        <SearchBar onSelect={handleCitySelect} />
      </header>

      {/* Error state */}
      {error && (
        <div className="mx-auto max-w-7xl">
          <div className="weather-card mb-6 p-6 text-center">
            <p className="text-red-400">{error}</p>
            <p className="mt-2 text-sm text-slate-400">
              Make sure your <code className="text-sky-400">VITE_OPENWEATHER_API_KEY</code> is set
              in <code className="text-sky-400">.env</code>
            </p>
          </div>
        </div>
      )}

      {/* No location yet */}
      {!coordinates && !geolocation.error && !error && (
        <div className="mx-auto max-w-7xl">
          <div className="weather-card p-12 text-center">
            <CloudRain className="mx-auto mb-4 h-16 w-16 animate-pulse text-sky-400/50" />
            <p className="text-lg text-slate-400">
              {geolocation.isLoading
                ? "Detecting your location..."
                : "Search for a city to get started"}
            </p>
          </div>
        </div>
      )}

      {/* Geolocation denied — prompt search */}
      {!coordinates && geolocation.error && (
        <div className="mx-auto max-w-7xl">
          <div className="weather-card p-12 text-center">
            <p className="mb-2 text-slate-300">Location access denied</p>
            <p className="text-sm text-slate-500">
              Use the search bar above to look up a city.
            </p>
          </div>
        </div>
      )}

      {/* Main dashboard grid */}
      {coordinates && (
        <main className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-3">
          {/* Left column — current + chart */}
          <section className="lg:col-span-2 flex flex-col gap-6">
            <CurrentWeather
              data={current}
              cityName={cityName}
              isLoading={isLoading}
            />
            <WeatherChart hourly={hourly} isLoading={isLoading} />
            <HourlyForecast hourly={hourly} isLoading={isLoading} />
          </section>

          {/* Right column — daily + widgets */}
          <section className="flex flex-col gap-6">
            <DailyForecast daily={daily} isLoading={isLoading} />
            <div className="grid grid-cols-2 gap-6 lg:grid-cols-1">
              <UVIndex uvi={current?.uvi} isLoading={isLoading} />
              <SunriseSunset
                sunrise={current?.sunrise}
                sunset={current?.sunset}
                timezone={current?.timezone}
                isLoading={isLoading}
              />
            </div>
          </section>
        </main>
      )}

      {/* Footer */}
      <footer className="mx-auto mt-12 max-w-7xl text-center text-xs text-slate-600">
        Powered by OpenWeatherMap &middot; Built with React, Tailwind CSS &amp; Recharts
      </footer>
    </div>
  );
}
