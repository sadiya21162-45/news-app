import React from "react";
import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero">
      <div className="container">
        <h1>Stay Informed with the Latest News</h1>
        <p>
          Discover breaking news, trending stories, and in-depth analysis from
          around the world
        </p>
        <div className="search-bar">
          <input type="text" placeholder="Search for news..." />
          <button>
            <i className="fas fa-search"></i>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
