
import React from 'react';
import { Link } from 'react-router-dom';

const Header = ({ cartCount }) => {
  return (
    <header className="header">
      <Link to="/" className="logo">
        <h1>Foodie</h1>
      </Link>
      <nav className="nav-links">
        <Link to="/">Accueil</Link>
        <Link to="/cart" className="cart-link">
          Panier ({cartCount})
        </Link>
      </nav>
    </header>
  );
};

export default Header;