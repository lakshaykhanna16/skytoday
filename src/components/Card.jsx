import '../styles/Card.css'

function Card({ weather }) {
    return (
        <article className="weather-card">
            <h2>{weather.city}</h2>

            <p className="date">{weather.date}</p>

            <p className="temperature">
                {weather.temperature}°C
            </p>

            <p className="condition">{weather.condition}</p>

            <div className="weather-details">
                <div className="weather-detail">
                    <p>Humidity</p>
                    <strong>{weather.humidity}%</strong>
                </div>

                <div className="weather-detail">
                    <p>Wind speed</p>
                    <strong>{weather.windSpeed} km/h</strong>
                </div>
            </div>
        </article>
    )
}

export default Card
