import './App.css'

function App() {
  return (
    <main className="app">
      <header className="app-header">
        <h1>SkyToday</h1>
        <p>Your weather, at a glance.</p>
      </header>

      <section className="search-section">
        <label htmlFor="city-search">Search for a city</label>

        <input
          id="city-search"
          type="text"
          placeholder="Enter a city name..."
        />
      </section>
    </main>
  )
}

export default App
