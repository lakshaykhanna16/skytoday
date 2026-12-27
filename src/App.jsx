import Header from './components/Header'
import SearchBar from './components/SearchBar'
import Card from './components/Card'
import weatherData from './data/weatherData'

function App() {
    return (
        <main className="app">
            <Header />
            <SearchBar />

            <section className="weather-list">
                {weatherData.map((weather) => (
                    <Card
                        key={weather.id}
                        weather={weather}
                    />
                ))}
            </section>
        </main>
    )
}

export default App