import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();

  return (
    <nav className="navbar">
      <ul className="nav-links">
        <li>
          <Link 
            to="/" 
            className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
          >
            Home
          </Link>
        </li>
        <li>
          <Link 
            to="/array" 
            className={`nav-link ${location.pathname === '/array' ? 'active' : ''}`}
          >
            Array
          </Link>
        </li>
        <li>
          <Link 
            to="/stack" 
            className={`nav-link ${location.pathname === '/stack' ? 'active' : ''}`}
          >
            Stack
          </Link>
        </li>
        <li>
          <Link 
            to="/queue" 
            className={`nav-link ${location.pathname === '/queue' ? 'active' : ''}`}
          >
            Queue
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
