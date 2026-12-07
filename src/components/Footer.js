import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <h3>LITTLE LEMON</h3>
          <p>Authentic Mediterranean dining in the heart of Chicago.</p>
        </div>
        <div>
          <h4>Navigation</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/booking">Reservations</Link></li>
          </ul>
        </div>
        <div>
          <h4>Contact</h4>
          <p>123 Mediterranean Way, Chicago, IL</p>
          <p>(312) 555-0198</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
