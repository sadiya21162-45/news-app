import React, { useState } from "react";
import "./App.css";
import Header from "./components/Header";
import Hero from "./components/Hero";
import NewsSection from "./components/NewsSection";
import Advertisement from "./components/Advertisement";
import Footer from "./components/Footer";

function App() {
  const [activeSection, setActiveSection] = useState("trending");

  const newsData = {
    trending: [
      {
        id: 1,
        title: "New AI Breakthrough Changes Everything",
        summary:
          "Scientists have developed a new AI system that can predict weather patterns with 99% accuracy.",
        category: "Technology",
        image:
          "https://images.unsplash.com/photo-1588681664899-f142ff2dc9b1?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        time: "2 hours ago",
        views: "4.5k",
      },
      // More articles...
    ],
    world: [
      {
        id: 1,
        title: "Global Summit Addresses Climate Change",
        summary:
          "World leaders gather to discuss urgent action needed to combat climate change and reduce emissions.",
        category: "Politics",
        image:
          "https://images.unsplash.com/photo-1587334274527-ba54f0b5a357?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        time: "1 day ago",
        views: "5.3k",
      },
      // More articles...
    ],
    technology: [
      {
        id: 1,
        title: "New Smartphone with Holographic Display",
        summary:
          "Tech company unveils revolutionary smartphone that projects 3D holograms without special glasses.",
        category: "Innovation",
        image:
          "https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        time: "4 hours ago",
        views: "8.2k",
      },
      // More articles...
    ],
  };

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="App">
      <Header scrollToSection={scrollToSection} activeSection={activeSection} />
      <Hero />
      <NewsSection
        id="trending"
        title="Trending News"
        icon="fire"
        news={newsData.trending}
      />
      <Advertisement />
      <NewsSection
        id="world"
        title="World News"
        icon="globe"
        news={newsData.world}
      />
      <NewsSection
        id="technology"
        title="Technology News"
        icon="microchip"
        news={newsData.technology}
      />
      <Footer />
    </div>
  );
}

export default App;
