import React from "react";
import { Link } from "react-router-dom";
import Nav from "./Nav";

function Header() {
  return (
    <header className="site-header">
      <div className="container header-content">
        <Link to="/" className="brand-logo" aria-label="Little Lemon Home">
          <span className="logo-icon" aria-hidden="true">🍋</span>
          <span className="logo-text">LITTLE LEMON</span>
        </Link>
        <Nav />
      </div>
    </header>
  );
}

export default Header;
