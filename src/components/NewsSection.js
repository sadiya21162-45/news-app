import React from "react";
import "./NewsSection.css";

const NewsSection = ({ id, title, icon, news }) => {
  return (
    <div id={id} className="news-section">
      <div className="container">
        <div className="section-title">
          <i className={`fas fa-${icon}`}></i>
          <h2>{title}</h2>
        </div>
        <div className="news-grid">
          {news.map((article) => (
            <div key={article.id} className="news-card">
              <img src={article.image} alt={article.title} />
              <div className="news-content">
                <span className="category-tag">{article.category}</span>
                <h3>{article.title}</h3>
                <p>{article.summary}</p>
                <div className="news-meta">
                  <span>
                    <i className="far fa-clock"></i> {article.time}
                  </span>
                  <span>
                    <i className="far fa-eye"></i> {article.views}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NewsSection;
