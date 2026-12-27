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
    const [suggestions, setSuggestions] = useState([])
    const [locationName, setLocationName] = useState('')
    const [searchLoading, setSearchLoading] = useState(false)
    const [locationLoading, setLocationLoading] = useState(false)

    useEffect(() => {
        if (!location) return

        async function fetchWeather() {
            setLoading(true)
            setError('')
            setWeather(null)

            try {
                const url = `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,wind_direction_10m&hourly=temperature_2m,weather_code,precipitation_probability&daily=sunrise,sunset,weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=auto&forecast_days=7&forecast_hours=24`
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

    function handleSelectCity(city) {
        setLocation({
            latitude: city.latitude,
            longitude: city.longitude,
        })
        setLocationName(`${city.name}, ${city.country}`)
        setSearchQuery(city.name)
        setSuggestions([])
        setError('')
    }

    function handleSearchQueryChange(query) {
        setSearchQuery(query)
        setSuggestions([])
    }

    async function handleGetLocation() {
        if (!navigator.geolocation) {
            setError('Geolocation is not supported by this browser.')
            return
        }

        setLocationLoading(true)
        setError('')

        navigator.geolocation.getCurrentPosition(
            async (position) => {
                const latitude = position.coords.latitude
                const longitude = position.coords.longitude

                setLocation({ latitude, longitude })
                setLocationName('Your current location')
                setSuggestions([])

                const url = `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`

                try {
                    const response = await fetch(url)

                    if (!response.ok) {
                        throw new Error('Could not identify your location.')
                    }

                    const data = await response.json()
                    const city = data.city || data.locality || data.principalSubdivision
                    const country = data.countryName

                    if (city && country) {
                        setLocationName(`${city}, ${country}`)
                    } else if (city || country) {
                        setLocationName(city || country)
                    }
                } catch (err) {
                    console.error('Reverse geocoding failed:', err)
                } finally {
                    setLocationLoading(false)
                }
            },
            (positionError) => {
                const messages = {
                    1: 'Location permission was denied. Allow location access in your browser settings.',
                    2: 'Your location is currently unavailable. Please try again.',
                    3: 'Location request timed out. Please try again.',
                }

                setError(messages[positionError.code] || 'Unable to get your location.')
                setLocationLoading(false)
            },
            {
                enableHighAccuracy: false,
                timeout: 10000,
                maximumAge: 300000,
            }
        )
    }

    async function handleSearch() {
        const query = searchQuery.trim()

        if (!query) {
            setSuggestions([])
            setError('Please enter a city name.')
            return
        }

        setSearchLoading(true)
        setSuggestions([])
        setError('')

        try {
            const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=5&language=en&format=json`
            const response = await fetch(url)

            if (!response.ok) {
                throw new Error('Failed to search locations')
            }

            const data = await response.json()

            if (!data.results || data.results.length === 0) {
                setError('No matching locations found.')
                return
            }

            setSuggestions(data.results || [])
        } catch (err) {
            setSuggestions([])
            setError(err.message)
        } finally {
            setSearchLoading(false)
        }
    }


    return (
        <main className="app">
            <Header
                title="SkyToday"
                subtitle="A little closer to the sky."
                searchQuery={searchQuery}
                setSearchQuery={handleSearchQueryChange}
                onSearch={handleSearch}
                suggestions={suggestions}
                handleSelectCity={handleSelectCity}
            />

            {searchLoading && (
                <p className="status-message">Searching locations...</p>
            )}

            {locationLoading && (
                <p className="status-message">Finding your location...</p>
            )}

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
                    <WeatherCard weather={weather} locationName={locationName} />
                    <button className="location-button" type="button" onClick={handleGetLocation}>
                        Use my current location
                    </button>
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
