# Weather Dashboard

A modern, responsive weather dashboard built with React, Tailwind CSS, and Recharts. Displays current conditions, hourly and 7-day forecasts, temperature/precipitation charts, UV index, and sunrise/sunset data powered by the OpenWeatherMap API.

## Features

- Current weather conditions with detailed metrics
- Hourly forecast with horizontal scrolling cards
- 7-day daily forecast
- Interactive temperature and precipitation charts (Recharts)
- UV index gauge
- Sunrise/sunset arc visualization
- City search with autocomplete via OpenWeatherMap Geocoding API
- Browser geolocation for automatic local weather
- Dark theme optimized for weather viewing

## Tech Stack

- **React 19** (via Vite)
- **TypeScript**
- **Tailwind CSS v4**
- **Recharts** for data visualization
- **Axios** for HTTP requests
- **Lucide React** for icons

## Getting Started

### Prerequisites

- Node.js 18+
- An [OpenWeatherMap API key](https://openweathermap.org/api) (free tier works)

### Setup

```bash
# Install dependencies
npm install

# Copy the env example and add your API key
cp .env.example .env
# Edit .env and add your VITE_OPENWEATHER_API_KEY

# Start the dev server
npm run dev
```

The app will open at [http://localhost:3000](http://localhost:3000).

### Build for Production

```bash
npm run build
npm run preview
```

## API Keys

| Variable | Required | Description |
|---|---|---|
| `VITE_OPENWEATHER_API_KEY` | Yes | OpenWeatherMap API key (free tier: Current Weather, 5-day forecast) |
| `VITE_MAPBOX_TOKEN` | No | Mapbox token for enhanced geocoding (falls back to OpenWeatherMap geocoding) |

## Project Structure

```
src/
  components/    UI components (CurrentWeather, HourlyForecast, etc.)
  hooks/         Custom React hooks (useWeather, useGeolocation)
  lib/           API client and utility functions
  types/         TypeScript interfaces
```
