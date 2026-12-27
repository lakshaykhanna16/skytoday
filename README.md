# SkyToday

A responsive weather app that displays current local weather using your browser's location and the [Open-Meteo API](https://open-meteo.com/).

**Live app:** [skytoday.vercel.app](https://skytoday.vercel.app)

## Features

- Get current weather for your location, with browser permission
- View temperature, feels-like temperature, humidity, and wind speed
- See a weather description and matching icon for current conditions
- Responsive layout for desktop and mobile screens
- Loading and error states while weather data is retrieved

> City search and forecast views are not implemented yet. Weather is currently loaded for your browser's location.

## Tech Stack

- React
- JavaScript (ES modules)
- Vite
- CSS
- Open-Meteo Forecast API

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

SkyToday requests current conditions from Open-Meteo using the latitude and longitude returned by the browser's Geolocation API. No API key is required for the current endpoint. Weather codes are translated into descriptions and icons in `src/utils/weather.js`.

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
    │   ├── SearchBar.jsx
    │   └── WeatherCard.jsx
    ├── styles/
    │   ├── App.css
    │   ├── Header.css
    │   ├── SearchBar.css
    │   ├── WeatherCard.css
    │   └── index.css
    └── utils/
        └── weather.js
```

- `App.jsx` owns application state, browser geolocation, and the weather request.
- `components/` contains the page header, search UI, and current-weather card.
- `styles/` contains global styles and component stylesheets.
- `utils/weather.js` maps Open-Meteo weather codes to user-facing descriptions and icons.

## Data Source

Weather data is provided by [Open-Meteo](https://open-meteo.com/). SkyToday sends location coordinates to its forecast endpoint only after the user requests location-based weather.

## Author

[Lakshay Khanna](https://github.com/lakshaykhanna16)