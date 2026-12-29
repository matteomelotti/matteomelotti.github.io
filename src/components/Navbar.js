import React from "react";

const Navbar = () => {
  return (
    <header className="site-header">
      <nav className="navbar-wrapper" aria-label="Main navigation">
        <a href="#home" className="name">
          Matteo Melotti<span>.</span>
        </a>

        <div className="links-wrapper">
          <a href="#about">About</a>
          <a href="#work">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#contact" className="contact-link">
            Contact
          </a>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
