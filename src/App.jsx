import { useState, useEffect } from 'react'
import './styles/App.css'
import Header from './components/Header'
import WeatherCard from './components/WeatherCard'

function App() {
    const [location, setLocation] = useState(null)
    const [searchQuery, setSearchQuery] = useState('')
    const [weather, setWeather] = useState(null)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')


    useEffect(() => {
        if (!location) return

        async function fetchWeather() {
            setLoading(true)
            setError('')

            try {
                const url = `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&timezone=auto`

                const response = await fetch(url)

                if (!response.ok) {
                    throw new Error('Failed to fetch weather')
                }

                const data = await response.json()

                setWeather(data)

            } catch (err) {
                setError(err.message)
            } finally {
                setLoading(false)
            }
        }
        fetchWeather()
    }, [location])

    function handleGetLocation() {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const latitude = position.coords.latitude
                const longitude = position.coords.longitude
                setLocation({ latitude, longitude })
            },
            (error) => {
                setError(error.message)
            }
        )
    }

    return (
        <main className="app">
            <Header
                title="SkyToday"
                subtitle="A little closer to the sky."
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
            />

            {!weather && (
                <section className="hero-section">
                    <p className="eyebrow">WEATHER, WHEREVER YOU ARE</p>

                    <h2>
                        Know your sky.
                        <br />
                        Plan your day.
                    </h2>

                    <p className="hero-description">
                        Get real-time weather updates for your location
                        or discover the weather anywhere in the world.
                    </p>

                    <button className="location-button" type="button" onClick={handleGetLocation}>
                        <span>◎</span>
                        Use my current location
                    </button>

                    <p className="location-note">
                        Your browser will ask for location permission.
                    </p>
                </section>
            )}

            {loading && (
                <p className="status-message">Getting your weather...</p>
            )}

            {error && (
                <p className="error-message">{error}</p>
            )}

            {weather && (
                <section className="weather-result">
                    <WeatherCard weather={weather} />
                </section>
            )}

            <footer className="app-footer">
                <p>Made for wherever life takes you.</p>
                <span>SKYTODAY © 2026</span>
            </footer>
        </main>
    )
}


export default App
