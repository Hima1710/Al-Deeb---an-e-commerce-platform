import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export function Header() {
  const { getCartCount } = useCart();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header id="header">
      <Link to="/" className="logo-text">الديب</Link>
      <nav id="navbar" className={isMobileMenuOpen ? 'active' : ''}>
        <i id="close" className="fas fa-times" onClick={toggleMobileMenu}></i>
        <ul>
          <li><Link to="/" onClick={() => setIsMobileMenuOpen(false)}>Home</Link></li>
          <li><Link to="/women" onClick={() => setIsMobileMenuOpen(false)}>Women</Link></li>
          <li><Link to="/men" onClick={() => setIsMobileMenuOpen(false)}>Men</Link></li>
          <li><Link to="/contact" onClick={() => setIsMobileMenuOpen(false)}>Contact</Link></li>
        </ul>
      </nav>
      <Link to="/cart" className="cart-link desktop-cart">
        <i className="fa fa-shopping-cart"></i>
        {getCartCount() > 0 && <span className="cart-count">{getCartCount()}</span>}
      </Link>
      <div id="mobile">
        <Link to="/cart" className="cart-link">
          <i className="fa fa-shopping-cart"></i>
          {getCartCount() > 0 && <span className="cart-count">{getCartCount()}</span>}
        </Link>
        <i id="bar" className="fas fa-bars" onClick={toggleMobileMenu}></i>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="section-p1">
      <div className="col">
        <div className="logo-text">الديب</div>
        <h4>contact:</h4>
        <p><strong>Address:</strong> مصر</p>
        <p><strong>Phone:</strong> 01558905021</p>
        <p><strong>Hours:</strong> 10:00 - 18:00, Mon - Sat</p>
        <div className="follow">
          <h4>follow us</h4>
          <div className="icon">
            <i className="fab fa-facebook-f"></i>
            <i className="fab fa-twitter"></i>
            <i className="fab fa-instagram"></i>
            <i className="fab fa-pinterest-p"></i>
            <i className="fab fa-youtube"></i>
          </div>
        </div>
      </div>
      <div className="col">
        <h4>About</h4>
        <a href="#">About us</a>
        <a href="#">Privacy Policy</a>
        <a href="#">Terms & Conditions</a>
        <a href="#">Contact Us</a>
      </div>
      <div className="col">
        <h4>My Account</h4>
        <a href="#">Sign In</a>
        <a href="#">View Cart</a>
        <a href="#">My Wishlist</a>
        <a href="#">Track My Order</a>
      </div>
      <div className="col">
        <h4>Install App</h4>
        <p>From App Store or Google Play</p>
        <div className="row">
          <img src="/img/pay/app.jpg" alt="app store" />
          <img src="/img/pay/play.jpg" alt="google play" />
        </div>
        <p>Secured Payment Gateways</p>
        <img src="/img/pay/pay.png" alt="payment" />
      </div>
      <div className="copyright">
        <p>2025، الديب - منصة تجارة إلكترونية</p>
      </div>
    </footer>
  );
}

export function Layout({ children }) {
  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  );
}
