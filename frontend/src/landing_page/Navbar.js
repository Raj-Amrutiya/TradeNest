
import React from "react";
import { Link } from "react-router-dom";

import "../index.css";

function NavBar() {
  return (
    <nav className="navbar navbar-light bg-white py-0 sticky-top zerodha-navbar" aria-label="Main">
      <div className="container-fluid px-0 zerodha-container">

        {/* Logo */}
        <Link className="navbar-brand py-0" to="/">
          <img
            src="/media/logo.svg"
            alt="Zerodha"
            width="205"
            className="d-block"
          />
        </Link>

        {/* Navbar Links */}
        <ul className="navbar-nav d-none d-md-flex flex-row ms-auto align-items-center zerodha-nav-links">

          <li className="nav-item">
            <Link className="nav-link px-0" to="/signup">
              Signup
            </Link>
          </li>

          <li className="nav-item">
            <Link className="nav-link px-0" to="/about">
              About
            </Link>
          </li>

          <li className="nav-item">
            <Link className="nav-link px-0" to="/products">
              Products
            </Link>
          </li>

          <li className="nav-item">
            <Link className="nav-link px-0" to="/pricing">
              Pricing
            </Link>
          </li>

          <li className="nav-item">
            <Link className="nav-link px-0" to="/support">
              Support
            </Link>
          </li>

        </ul>

        {/* Hamburger Button */}
        <button
          type="button"
          className="btn border-0 p-0 d-flex align-items-center justify-content-end zerodha-menu"
          aria-label="Open menu"
        >
          <svg width="30" height="25" viewBox="0 0 30 25" aria-hidden="true">
            <path
              d="M1 3H29M1 12.5H29M1 22H29"
              stroke="#424242"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>
        </button>

      </div>

      {/* Offcanvas Menu */}
      {/* Add your Bootstrap offcanvas menu here when needed */}

    </nav>
  );
}

export default NavBar;
