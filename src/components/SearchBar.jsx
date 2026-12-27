import '../styles/SearchBar.css'

function SearchBar({ searchQuery, setSearchQuery, onSearch, suggestions, handleSelectCity }) {
    return (
        <section className="search-section">
            <form
                className="search-controls"
                onSubmit={(event) => {
                    event.preventDefault()
                    onSearch()
                }}
            >
                <div className="search-input-wrapper">
                    <input
                        id="city-search"
                        type="text"
                        placeholder="Search city... e.g. London"
                        value={searchQuery}
                        aria-label="Search locations"
                        onKeyDown={(event) => {
                            if (event.key === 'Enter') {
                                event.preventDefault()
                                onSearch()
                            }
                        }}
                        onChange={(event) => setSearchQuery(event.target.value)}
                    />
                    {suggestions.length > 0 && (
                        <div className="suggestions-list">
                            {suggestions.map((city) => (
                                <button
                                    key={city.id}
                                    type="button"
                                    className="suggestion-item"
                                    aria-label={`${city.name}${city.admin1 ? `, ${city.admin1}` : ''}, ${city.country}`}
                                    onClick={() => handleSelectCity(city)}
                                >
                                    <strong>{city.name}</strong>
                                    <span>
                                        {city.admin1 ? `${city.admin1}, ` : ''}
                                        {city.country}
                                    </span>
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                <button className="search-button" type="submit">
                    Search
                </button>
            </form>
        </section>
    )
}

export default SearchBar
