import '../styles/Header.css'
import SearchBar from './SearchBar'

function Header({ title, subtitle, searchQuery, setSearchQuery, onSearch, suggestions, handleSelectCity }) {
    return (
        <header className="app-header">
            <div className="header-brand">
                <a className="brand" href="/">
                    <span className="brand-icon">☀</span>
                    <span>{title}</span>
                </a>

                <p>{subtitle}</p>
            </div>

            <SearchBar
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                onSearch={onSearch}
                suggestions={suggestions}
                handleSelectCity={handleSelectCity}
            />
        </header>
    )
}

export default Header
