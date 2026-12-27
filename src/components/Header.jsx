import '../styles/Header.css'
import SearchBar from './SearchBar'

function Header({ title, subtitle, searchQuery, setSearchQuery }) {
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
            />
        </header>
    )
}

export default Header
