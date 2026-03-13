import { useState, useEffect } from "react";
import "./Header.css";

export default function Header() {

  const [show, setShow] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {

    const controlNavbar = () => {

      if (window.scrollY > lastScrollY) {
        setShow(false);
      } else {
        setShow(true);
      }

      setLastScrollY(window.scrollY);
    };

    window.addEventListener("scroll", controlNavbar);

    return () => {
      window.removeEventListener("scroll", controlNavbar);
    };

  }, [lastScrollY]);

  return (
    <header className={`navbar ${show ? "show" : "hide"}`}>

      <div className="nav-container">

        {/* Logo */}
        <div className="logo">
          ⚡ Windore
        </div>

        {/* Desktop Menu */}
        <nav className="nav-menu">
          <a href="#">Home</a>
          <a href="#">About</a>
          <a href="#">Product</a>
          <a href="#">Services</a>
          <a href="#">Benefits</a>
        </nav>

        {/* Buttons */}
        <div className="nav-buttons">
          <button className="contact-btn">Contact us</button>
          <button className="register-btn">Registration</button>
        </div>

        {/* Hamburger Menu */}
        <div
          className="hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>

      </div>

      {/* Mobile Side Menu */}
      <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
        <a href="#">Home</a>
        <a href="#">About</a>
        <a href="#">Product</a>
        <a href="#">Services</a>
        <a href="#">Benefits</a>
      </div>

    </header>
  );
}