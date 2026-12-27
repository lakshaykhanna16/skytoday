import '../styles/WeatherCard.css'
import {
    getWeatherDescription,
    getWeatherIcon,
    getWindDirection,
} from '../utils/weather'
import HourlyForecast from './HourlyForecast'

function formatLocalTime(dateString, timezone, utcOffsetSeconds, includeWeekday = false) {
    const utcDate = new Date(`${dateString}Z`)
    const actualDate = new Date(utcDate.getTime() - utcOffsetSeconds * 1000)

    return new Intl.DateTimeFormat(undefined, {
        ...(includeWeekday && { weekday: 'long' }),
        hour: 'numeric',
        minute: '2-digit',
        timeZone: timezone,
    }).format(actualDate)
}

function Card({ weather, locationName }) {
    const { current, daily, timezone, utc_offset_seconds: utcOffsetSeconds } = weather

    return (
        <article className="weather-card">
            <h2>{locationName}</h2>

            <p className="date">
                {formatLocalTime(current.time, timezone, utcOffsetSeconds, true)}
            </p>

            <div className="temperature-row">
                <p className="temperature">
                    {Math.round(current.temperature_2m)}°C
                </p>
                <span className="weather-icon" aria-hidden="true">
                    {getWeatherIcon(current.weather_code)}
                </span>
            </div>

            <p className="condition">
                {getWeatherDescription(current.weather_code)}
            </p>

            <p className="feels-like">
                Feels like: {Math.round(current.apparent_temperature)}°C
            </p>

            <div className="weather-details">
                <div className="weather-detail">
                    <p>Humidity</p>
                    <strong>{current.relative_humidity_2m}%</strong>
                </div>

                <div className="weather-detail">
                    <p>Wind speed</p>
                    <strong>{current.wind_speed_10m} km/h</strong>
                </div>

                <div className="weather-detail">
                    <p>Wind direction</p>
                    <strong>{getWindDirection(current.wind_direction_10m)}</strong>
                </div>

                <div className="weather-detail">
                    <p>Sunrise</p>
                    <strong>
                        {formatLocalTime(daily.sunrise[0], timezone, utcOffsetSeconds)}
                    </strong>
                </div>

                <div className="weather-detail">
                    <p>Sunset</p>
                    <strong>
                        {formatLocalTime(daily.sunset[0], timezone, utcOffsetSeconds)}
                    </strong>
                </div>
            </div>

            <HourlyForecast weather={weather} />
        </article>
    )
}

export default Card
