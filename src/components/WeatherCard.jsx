import '../styles/WeatherCard.css'
import { getWeatherDescription, getWeatherIcon } from '../utils/weather'

function Card({ weather, locationName }) {
    return (
        <article className="weather-card">
            <h2>Current Weather</h2>
            <h3>{locationName}</h3>

            <p className="date">
                {new Date(weather.current.time).toLocaleString()}
            </p>

            <div className="temperature-row">
                <p className="temperature">
                    {weather.current.temperature_2m}°C
                </p>
                <span className="weather-icon" aria-hidden="true">
                    {getWeatherIcon(weather.current.weather_code)}
                </span>
            </div>

            <p className="condition">
                {getWeatherDescription(weather.current.weather_code)}
            </p>

            <p>
                Feels like: {weather.current.apparent_temperature}°C
            </p>

            <div className="weather-details">
                <div className="weather-detail">
                    <p>Humidity</p>
                    <strong>
                        {weather.current.relative_humidity_2m}%
                    </strong>
                </div>

                <div className="weather-detail">
                    <p>Wind speed</p>
                    <strong>
                        {weather.current.wind_speed_10m} km/h
                    </strong>
                </div>
            </div>
        </article>
    )
}

export default Card
