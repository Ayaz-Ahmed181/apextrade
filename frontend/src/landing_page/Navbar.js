import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg border-bottom sticky-top py-3" style={{ backgroundColor: "#f8f9fa" }}>
      <div className="container-fluid px-4">
        {/* Custom Logo & Brand */}
        <Link className="navbar-brand d-flex align-items-center text-decoration-none" to="/">
          {/* Custom SVG Icon Badge */}
          <div 
            className="bg-primary text-white d-flex align-items-center justify-content-center rounded-3 me-2" 
            style={{ width: "36px", height: "36px" }}
          >
            <i className="bi bi-graph-up-arrow fs-5"></i>
          </div>
          <span className="fw-bold fs-4 text-dark tracking-tight">
            Apex<span className="text-primary">Trade</span>
          </span>
        </Link>

        {/* Mobile Toggle Button */}
        <button
          className="navbar-toggler border-0"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Nav Links */}
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0 fw-medium">
            <li className="nav-item">
              <Link className="nav-link text-secondary mx-2" to="/signup">
                Signup
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-secondary mx-2" to="/login">
                Login
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-secondary mx-2" to="/about">
                About
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-secondary mx-2" to="/products">
                Products
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-secondary mx-2" to="/pricing">
                Pricing
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-secondary mx-2" to="/support">
                Support
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-secondary mx-2" to="#" aria-label="Menu">
                <i className="bi bi-list fs-5"></i>
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;