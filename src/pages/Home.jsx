import { Link } from "react-router-dom";
import { packages } from "../data/packages";
import PackageCard from "../components/PackageCard";

function Home() {
  const featured = packages.slice(0, 3);

  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <span className="hero-tag">
            ✈️ Explore the world with confidence
          </span>

          <h1>
            Your Journey.
            <br />
            <span>Our Passion.</span>
          </h1>

          <p>
            Discover beautiful destinations, exciting adventures
            and unforgettable experiences with TravelEase.
          </p>

          <div className="hero-buttons">
            <Link to="/destinations" className="btn">
              Explore Destinations
            </Link>

            <Link to="/packages" className="btn outline">
              View Packages
            </Link>
          </div>
        </div>
      </section>

      <section className="stats">
        <div>
          <strong>50+</strong>
          <span>Destinations</span>
        </div>

        <div>
          <strong>10K+</strong>
          <span>Happy Travelers</span>
        </div>

        <div>
          <strong>15+</strong>
          <span>Years Experience</span>
        </div>

        <div>
          <strong>4.9/5</strong>
          <span>Customer Rating</span>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <span>POPULAR CHOICES</span>
          <h2>Featured Travel Packages</h2>
          <p>
            Carefully designed experiences for every kind of traveler.
          </p>
        </div>

        <div className="card-grid">
          {featured.map((item) => (
            <PackageCard
              key={item.id}
              packageItem={item}
            />
          ))}
        </div>
      </section>

      <section className="why-section">
        <div>
          <span className="section-label">WHY TRAVELEASE?</span>
          <h2>Travel made easy.</h2>
          <p>
            We take care of the details so you can focus on
            creating unforgettable memories.
          </p>
        </div>

        <div className="features">
          <div className="feature">
            <span>🌍</span>
            <h3>Curated Destinations</h3>
            <p>Handpicked places worth exploring.</p>
          </div>

          <div className="feature">
            <span>💰</span>
            <h3>Best Prices</h3>
            <p>Great experiences at affordable prices.</p>
          </div>

          <div className="feature">
            <span>🛡️</span>
            <h3>Safe Travel</h3>
            <p>Your safety is our top priority.</p>
          </div>

          <div className="feature">
            <span>🤝</span>
            <h3>24/7 Support</h3>
            <p>We're here whenever you need us.</p>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;