import '../styles/Header.css'

function Header({ title, subtitle }) {
    return (
        <header className="app-header">
            <a className="brand" href="/">
                <span className="brand-icon">☀</span>
                <span>{title}</span>
            </a>

            <p>{subtitle}</p>
        </header>
    )
}

export default Header
