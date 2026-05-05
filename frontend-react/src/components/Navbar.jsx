import { Link } from 'react-router-dom';

function Navbar({ theme, toggleTheme }) {
    return (
        <nav>
            <div className="nav-links">
                <Link to="/">Головна</Link>
                <Link to="/news">Новини</Link>
                <Link to="/characters">Персонажі</Link>
                <Link to="/gallery">Галерея</Link>
                <Link to="/contact">Контакти</Link>
            </div>
            <button className="theme-toggle" onClick={toggleTheme}>
                {theme === 'dark' ? '☀' : '☾'}
            </button>
        </nav>
    );
}

export default Navbar;