# SkyToday

A responsive weather app for checking current conditions at your location or in a city you search for.

**Live app:** [skytoday.vercel.app](https://skytoday.vercel.app)

## Features

- Get weather for your current location, with browser permission
- Search for a city and choose from matching locations
- View temperature, feels-like temperature, humidity, and wind speed
- View wind direction, sunrise, and sunset
- Scroll through the next 24 hours of temperatures, weather icons, and rain chances
- See a weather description and matching icon for current conditions
- Responsive layout for desktop and mobile screens
- Loading and error states while weather data is retrieved

Press **Enter** or click **Search** to find a city. Choose a result to load its weather. Scroll the hourly forecast horizontally to see upcoming hours.

## Tech Stack

- React
- JavaScript (ES modules)
- Vite
- CSS
- Open-Meteo Forecast and Geocoding APIs
- BigDataCloud reverse geocoding for naming your current location

## Getting Started

### Prerequisites

- Node.js
- npm

### Run locally

```bash
git clone https://github.com/lakshaykhanna16/skytoday.git
cd skytoday
npm install
npm run dev
```

Open the local URL printed by Vite, usually [http://localhost:5173](http://localhost:5173).

The browser will ask for location permission when you choose **Use my current location**. Geolocation requires a secure context; `localhost` is supported for local development.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## Weather Data

SkyToday uses:

- The Open-Meteo Geocoding API to search for cities
- The Open-Meteo Forecast API to retrieve current conditions, the next 24 hours of hourly data, and daily forecast data for seven days
- The BigDataCloud reverse-geocoding endpoint to display a name for your current location

The app displays current conditions, sunrise and sunset, and an hourly scroll forecast. The daily response also includes high/low temperatures, weather codes, and precipitation probabilities. Weather codes are translated into descriptions and icons in `src/utils/weather.js`.

## Project Structure

```text
skytoday/
├── index.html
├── package.json
├── package-lock.json
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── components/
    │   ├── Header.jsx
    │   ├── HourlyForecast.jsx
    │   ├── SearchBar.jsx
    │   └── WeatherCard.jsx
    ├── styles/
    │   ├── App.css
    │   ├── Header.css
    │   ├── HourlyForecast.css
    │   ├── SearchBar.css
    │   ├── WeatherCard.css
    │   └── index.css
    └── utils/
        └── weather.js
```

- `App.jsx` owns application state, city search, browser geolocation, and the weather request.
- `components/` contains the page header, search UI, current-weather card, and scrollable hourly forecast.
- `styles/` contains global styles and component stylesheets.
- `utils/weather.js` maps Open-Meteo weather codes to user-facing descriptions and icons.

## Data Source

Weather data is provided by [Open-Meteo](https://open-meteo.com/). SkyToday sends location coordinates to its forecast endpoint only after the user requests location-based weather.

## Author

[Lakshay Khanna](https://github.com/lakshaykhanna16)