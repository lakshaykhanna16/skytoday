import { useState } from 'react'

import './styles/App.css'
import Header from './components/Header'
import SearchBar from './components/SearchBar'
import Card from './components/Card'

function App() {
    const [location, setLocation] = useState(null)
    const [searchQuery, setSearchQuery] = useState('')
    const [weather, setWeather] = useState(null)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

    return (
        <main className="app">
            <Header
                title="SkyToday"
                subtitle="A little closer to the sky."
            />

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

                <button className="location-button" type="button">
                    <span>◎</span>
                    Use my current location
                </button>

                <p className="location-note">
                    Your browser will ask for location permission.
                </p>
            </section>

            <SearchBar
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
            />

            {loading && (
                <p className="status-message">Getting your weather...</p>
            )}

            {error && (
                <p className="error-message">{error}</p>
            )}

            {weather && (
                <section className="weather-result">
                    <Card weather={weather} />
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
