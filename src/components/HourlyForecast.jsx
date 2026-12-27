import '../styles/HourlyForecast.css'
import { getWeatherIcon } from '../utils/weather'

function HourlyForecast({ weather }) {
    const { hourly, current } = weather

    let startIndex = hourly.time.findIndex(time => time === current.time)

    if (startIndex === -1) {
        startIndex = 0
    }

    const forecast = hourly.time.slice(startIndex, startIndex + 24)

    return (
        <section className="hourly-forecast">
            <h2>Hourly Forecast</h2>

            <div className="hourly-list">
                {forecast.map((time, index) => {
                    const hourIndex = startIndex + index

                    return (
                        <article className="hourly-item" key={time}>
                            <p>{index === 0 ? 'Now' : time.slice(11, 16)}</p>

                            <span className="hourly-icon" aria-hidden="true">
                                {getWeatherIcon(hourly.weather_code[hourIndex])}
                            </span>

                            <strong>
                                {Math.round(hourly.temperature_2m[hourIndex])}°C
                            </strong>

                            <small>
                                {hourly.precipitation_probability[hourIndex] ?? 0}% rain
                            </small>
                        </article>
                    )
                })}
            </div>
        </section>
    )
}

export default HourlyForecast
