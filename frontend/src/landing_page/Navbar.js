import React from "react";

function NavBar() {
  return (
    <nav
      className="navbar navbar-light bg-white py-0 sticky-top"
      aria-label="Main"
      style={{
        boxShadow: "0 1px 3px rgba(0, 0, 0, 0.08)",
        fontFamily: "Inter, system-ui, sans-serif",
      }}
    >
      <div
        className="container-fluid px-0"
        style={{ width: "min(92%, 1100px)", height: 64 }}
      >
        {/* Logo */}
        <a className="navbar-brand py-0" href="/">
          <img
            src="/media/logo.svg"
            alt="Zerodha"
            width="128"
            className="d-block"
          />
        </a>

        {/* Navbar Links */}
        <ul
          className="navbar-nav d-none d-md-flex flex-row ms-auto align-items-center"
          style={{
            gap: 44,
            fontSize: "14.4px",
            "--bs-nav-link-color": "#666",
            "--bs-nav-link-hover-color": "#387ed1",
          }}
        >
          <li className="nav-item">
            <a className="nav-link px-0" href="/">
              Signup
            </a>
          </li>

          <li className="nav-item">
            <a className="nav-link px-0" href="/">
              About
            </a>
          </li>

          <li className="nav-item">
            <a className="nav-link px-0" href="/">
              Products
            </a>
          </li>

          <li className="nav-item">
            <a className="nav-link px-0" href="/">
              Pricing
            </a>
          </li>

          <li className="nav-item">
            <a className="nav-link px-0" href="/">
              Support
            </a>
          </li>
        </ul>

        {/* Hamburger Button */}
        <button
          type="button"
          className="btn border-0 p-0 d-flex align-items-center justify-content-end"
          style={{ width: 44, height: 44, marginLeft: 14 }}
          data-bs-toggle="offcanvas"
          data-bs-target="#navbarDrawer"
          aria-controls="navbarDrawer"
          aria-label="Open menu"
        >
          <svg width="18" height="16" viewBox="0 0 18 16" aria-hidden="true">
            <path
              d="M1 2H17M1 8H17M1 14H17"
              stroke="#424242"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>

      {/* Offcanvas Menu */}
      {/* <div
        className="offcanvas offcanvas-end"
        tabIndex={-1}
        id="navbarDrawer"
        aria-labelledby="navbarDrawerLabel">
      </div> */}
    </nav>
  );
}

export default NavBar;
