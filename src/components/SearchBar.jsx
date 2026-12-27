import '../styles/SearchBar.css'
function SearchBar() {
    return (
        <section className="search-section">
            <label htmlFor="city-search">Search for a city</label>

            <input
                id="city-search"
                type="text"
                placeholder="Enter a city name..."
            />
        </section>
    )
}

export default SearchBar
