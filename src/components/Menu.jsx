import { Link } from 'react-router-dom';

const Menu = ({ isOpen, toggleMenu, hidden }) => {
    if (hidden) return null;

    return (
        <>
            <button className="mobile-menu-trigger" onClick={() => toggleMenu()} aria-label="Abrir menú">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="6 9 12 15 18 9"></polyline>
                </svg>
            </button>

            <ul className={`menu ${isOpen ? 'open' : ''}`} role="menubar" aria-label="Primary">
                <li><Link to="/" className="active" onClick={() => toggleMenu(false)}>INICIO</Link></li>
                <li><Link to="/diseno-digital" onClick={() => toggleMenu(false)}>DISEÑO</Link></li>
                <li><Link to="/desarrollos" onClick={() => toggleMenu(false)}>DESARROLLOS</Link></li>
                <li><Link to="/marketing" onClick={() => toggleMenu(false)}>MARKETING</Link></li>
                <li><Link to="/nosotros" onClick={() => toggleMenu(false)}>NOSOTROS</Link></li>
            </ul>
        </>
    );
};

export default Menu;
