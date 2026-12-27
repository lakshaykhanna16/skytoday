import '../styles/SearchBar.css'

function SearchBar({ searchQuery, setSearchQuery }) {
    return (
        <section className="search-section">
            <div className="search-heading">
                <h2>Explore another city</h2>
                <p>Curious about the weather somewhere else?</p>
            </div>

            <div className="search-controls">
                <input
                    id="city-search"
                    type="text"
                    placeholder="Search city... e.g. London"
                    value={searchQuery}
                    onChange={(event) => setSearchQuery(event.target.value)}
                />

                <button type="button">
                    Search
                </button>
            </div>
        </section>
    )
}

export default SearchBar
