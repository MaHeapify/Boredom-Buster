import { Sun, Moon } from 'lucide-react';
import './Header.css'

function Header({ darkMode, toggleTheme }) {
    return (
        <>
            <header className="header-section">
                <h1>bored.</h1>
                <button type="button" className="toggle-btn" onClick={toggleTheme}>
                    {darkMode ? <Sun size={25} /> : <Moon size={25} />}
                </button>
            </header>
            <div className="header-divider"></div>
        </>
    );
}

export default Header;
