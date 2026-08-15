import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <h2>✈️ TravelEase</h2>
          <p>
            Making your dream journeys simple, memorable and affordable.
          </p>
        </div>

        <div>
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/destinations">Destinations</Link>
          <Link to="/packages">Packages</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div>
          <h3>Contact</h3>
          <p>📍 Visakhapatnam, India</p>
          <p>📞 +91 98765 43210</p>
          <p>✉️ hello@travelease.com</p>
        </div>
      </div>

      <div className="copyright">
        © 2026 TravelEase. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;