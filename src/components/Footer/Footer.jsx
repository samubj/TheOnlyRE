import { Link } from "react-router-dom";

import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-section">
          <h2>THEONLYRE</h2>

          <p>
            Explore, compare and experience
            the complete Royal Enfield lineup.
            Built for riders and enthusiasts.
          </p>
        </div>

        <div className="footer-section">
          <h3>Quick Links</h3>

          <Link to="/">Home</Link>

          <Link to="/bikes">
            Bikes
          </Link>

          <Link to="/compare">
            Compare
          </Link>

          <Link to="/community">
            Community
          </Link>

          <Link to="/testride">
            Test Ride
          </Link>
        </div>

        <div className="footer-section">
          <h3>Popular Bikes</h3>

          <p>Classic 350</p>
          <p>Hunter 350</p>
          <p>Meteor 350</p>
          <p>Himalayan 450</p>
          <p>Interceptor 650</p>
        </div>

        <div className="footer-section">
          <h3>Contact</h3>

          <p>Chennai, Tamil Nadu</p>

          <p>support@theonlyre.com</p>

          <p>+91 9876543210</p>
        </div>

      </div>

      <div className="footer-bottom">
        © 2026 THEONLYRE. All Rights Reserved.
      </div>
    </footer>
  );
}

export default Footer;