import React from "react";
import "./Advertisement.css";

const Advertisement = () => {
  const celebrities = [
    {
      name: "Chris Evans",
      quote: "Best news source out there!",
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    },
    {
      name: "Emma Watson",
      quote: "I read NewsPulse every morning",
      image:
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    },
    {
      name: "Ryan Reynolds",
      quote: "Most reliable news platform",
      image:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    },
  ];

  return (
    <div className="ad-section">
      <div className="container">
        <h2 className="ad-title">Featured by Celebrities</h2>
        <p>Your favorite stars recommend our news app for staying informed</p>
        <div className="celebrities">
          {celebrities.map((celebrity, index) => (
            <div
              key={index}
              className="celebrity"
              style={{ animationDelay: `${index * 0.5}s` }}
            >
              <img src={celebrity.image} alt={celebrity.name} />
              <h4>{celebrity.name}</h4>
              <p>"{celebrity.quote}"</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Advertisement;
