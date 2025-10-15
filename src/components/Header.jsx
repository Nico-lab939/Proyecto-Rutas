import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Header.css';

const Header = () => {
  const location = useLocation();

  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <Link to="/" className="logo-link">
            <h2>Mi Web</h2>
          </Link>
        </div>
        <nav className="nav">
          <ul className="nav-list">
            <li className="nav-item">
              <Link 
                to="/inicio" 
                className={`nav-link ${location.pathname === '/inicio' || location.pathname === '/' ? 'active' : ''}`}
              >
                Inicio
              </Link>
            </li>
            <li className="nav-item">
              <Link 
                to="/contacto" 
                className={`nav-link ${location.pathname === '/contacto' ? 'active' : ''}`}
              >
                Contacto
              </Link>
            </li>
            <li className="nav-item">
              <Link 
                to="/servicios" 
                className={`nav-link ${location.pathname === '/servicios' ? 'active' : ''}`}
              >
                Servicios
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
