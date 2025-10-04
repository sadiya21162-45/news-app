import React from "react";
import "./Header.css";

const Header = ({ scrollToSection, activeSection }) => {
  return (
    <header>
      <div className="container">
        <div className="header-content">
          <div className="logo">
            <i className="fas fa-newspaper"></i>
            <span>NewsPulse</span>
          </div>
          <div className="nav-links">
            <a
              href="#trending"
              className={activeSection === "trending" ? "active" : ""}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("trending");
              }}
            >
              <i className="fas fa-fire"></i> Trending
            </a>
            <a
              href="#world"
              className={activeSection === "world" ? "active" : ""}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("world");
              }}
            >
              <i className="fas fa-globe"></i> World
            </a>
            <a
              href="#technology"
              className={activeSection === "technology" ? "active" : ""}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("technology");
              }}
            >
              <i className="fas fa-microchip"></i> Technology
            </a>
            <a href="#">
              <i className="fas fa-heartbeat"></i> Health
            </a>
            <a href="#">
              <i className="fas fa-basketball-ball"></i> Sports
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
