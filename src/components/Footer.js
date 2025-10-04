import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer>
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>About NewsPulse</h3>
            <p>
              Delivering accurate and timely news from around the world since
              2010. Our mission is to inform, educate, and inspire.
            </p>
          </div>
          <div className="footer-section">
            <h3>Connect With Us</h3>
            <p>
              Follow us on social media for the latest updates and breaking
              news.
            </p>
            <div className="social-icons">
              <a href="#">
                <i className="fab fa-facebook"></i>
              </a>
              <a href="#">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="#">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#">
                <i className="fab fa-linkedin"></i>
              </a>
            </div>
          </div>
          <div className="footer-section">
            <h3>Subscribe to Newsletter</h3>
            <p>
              Get the latest news delivered directly to your inbox every
              morning.
            </p>
            <div className="subscribe-form">
              <input type="email" placeholder="Your email address" />
              <button>Subscribe</button>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2023 NewsPulse. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
