import React, { useState, useEffect } from "react";
import "./Navbar.css"
const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
  const handleScroll = () => {
    const hero = document.getElementById("hero");

    if (!hero) return;

    const heroBottom = hero.getBoundingClientRect().bottom;

    // If hero bottom goes above navbar height
    if (heroBottom <= 80) {
      setScrolled(true);
    } else {
      setScrolled(false);
    }
  };

  window.addEventListener("scroll", handleScroll);

  // Run once on mount
  handleScroll();

  return () => window.removeEventListener("scroll", handleScroll);
}, []);


  return (
    <div className="">
       <nav className={`navbar navbar-expand-lg fixed-top p-3 ${
        scrolled ? "navbar-scrolled" : "navbar-transparent"
      }`}>
          <div className="container-fluid">
            <a className="navbar-brand fw-bold ms-5" href="#">
              QuickService
            </a>
            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#quickServiceNavbar">
              <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="quickServiceNavbar">
              <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
                <li className="nav-item">
                  <a className="nav-link" href="#">Electrician</a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="#">Plumber</a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="#">AC Service</a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="#">Washing Machine</a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="#">Fridge Repair</a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="#">Carpenter</a>
                </li>
              </ul>
              <div className="d-flex gap-2">
                <button className="btn btn-outline-light">Login</button>
                <button className="btn btn-light">Sign In</button>
              </div>

            </div>
          </div>
        </nav>
    </div>
  )
}

export default Navbar
