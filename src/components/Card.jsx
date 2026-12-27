import '../styles/Card.css'

function Card({ weather }) {
    return (
        <article className="weather-card">
            <h2>Current Weather</h2>

            <p className="date">
                {new Date(weather.current.time).toLocaleString()}
            </p>

            <p className="temperature">
                {weather.current.temperature_2m}°C
            </p>

            <p className="condition">
                Weather code: {weather.current.weather_code}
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
