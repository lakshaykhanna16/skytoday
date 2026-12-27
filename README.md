# SkyToday

A clean, responsive weather application built with **React** that helps you check current weather conditions and explore the next 24 hours for any location.

\<p align="center">
&#x20; \<a href="[https://skytoday.vercel.app](https://skytoday.vercel.app)">\<strong>Live Demo →\</strong>\</a>
&#x20; \&nbsp;·\&nbsp;
&#x20; \<a href="[https://github.com/lakshaykhanna16/skytoday](https://github.com/lakshaykhanna16/skytoday)">Source Code\</a>
\</p>

\<p align="center">
&#x20; \<img src="[https://img.shields.io/badge/React-19-149eca?logo=react&logoColor=white](https://img.shields.io/badge/React-19-149eca?logo=react\&logoColor=white)" alt="React 19" />
&#x20; \<img src="[https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white](https://img.shields.io/badge/Vite-8-646cff?logo=vite\&logoColor=white)" alt="Vite" />
&#x20; \<img src="[https://img.shields.io/badge/JavaScript-ES6%2B-f7df1e?logo=javascript&logoColor=222](https://img.shields.io/badge/JavaScript-ES6%2B-f7df1e?logo=javascript\&logoColor=222)" alt="JavaScript" />
&#x20; \<img src="[https://img.shields.io/badge/Deployment-Vercel-000?logo=vercel&logoColor=white](https://img.shields.io/badge/Deployment-Vercel-000?logo=vercel\&logoColor=white)" alt="Vercel" />
\</p>

---

## Overview

SkyToday lets you find weather information using your device's current location or by searching for a city. It presents essential weather details in a simple interface, alongside a horizontally scrollable hourly forecast.

The project was built as a hands-on introduction to React, API integration, component-based development, and deploying a frontend application.

## Features

- **City search** — search for locations and choose from matching results.
- **Current location** — use browser geolocation to retrieve weather for your location.
- **Current conditions** — view temperature, feels-like temperature, humidity, and weather conditions.
- **Wind information** — check wind speed and direction.
- **Sunrise and sunset** — see local sunrise and sunset times for the selected location.
- **24-hour forecast** — scroll through upcoming hourly temperatures, weather icons, and precipitation probabilities.
- **Responsive interface** — layouts adapt to desktop and mobile screens.
- **User feedback** — loading indicators and helpful error messages for search and location requests.

## Tech Stack

| Technology              | Purpose                                |
| ----------------------- | -------------------------------------- |
| React 19                | UI components and application state    |
| JavaScript (ES modules) | Application logic                      |
| Vite                    | Development server and build tooling   |
| CSS                     | Styling and responsive layouts         |
| Open-Meteo APIs         | City search and weather data           |
| BigDataCloud API        | Reverse geocoding for current location |
| Vercel                  | Production deployment                  |

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (LTS recommended)
- npm

### Installation

Clone the repository and install its dependencies:

```bash
git clone https://github.com/lakshaykhanna16/skytoday.git
cd skytoday
npm install
```

### Run locally

```bash
npm run dev
```

Open the local URL printed by Vite (usually [http://localhost:5173](http://localhost:5173)).

To use **Use my current location**, allow location access when your browser asks. Browser geolocation requires a secure context; `localhost` is supported during local development.

## Available Scripts

| Command           | Description                          |
| ----------------- | ------------------------------------ |
| `npm run dev`     | Start the local development server   |
| `npm run build`   | Build the application for production |
| `npm run preview` | Preview the production build locally |
| `npm run lint`    | Run ESLint checks                    |

## APIs & Data

SkyToday uses public APIs and does not require an API key for its current integrations.

- [**Open-Meteo Geocoding API**](https://open-meteo.com/en/docs/geocoding-api) — finds matching cities and their coordinates.
- [**Open-Meteo Forecast API**](https://open-meteo.com/en/docs) — provides current weather, hourly forecast values, sunrise, and sunset.
- [**BigDataCloud Reverse Geocoding API**](https://www.bigdatacloud.com/free-api/free-reverse-geocode-to-city-api) — converts the device's coordinates into a readable location name.

Weather codes returned by Open-Meteo are mapped to readable descriptions and emoji icons in `src/utils/weather.js`.

## Project Structure

```text
skytoday/
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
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

## Acknowledgements

- Weather data and city geocoding by [Open-Meteo](https://open-meteo.com/).
- Reverse geocoding by [BigDataCloud](https://www.bigdatacloud.com/).

## Author

**Lakshay Khanna**

[GitHub](https://github.com/lakshaykhanna16) · [LinkedIn](https://www.linkedin.com/)

---

\<p align="center">   Made with React and a little curiosity. \</p>
