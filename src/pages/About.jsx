function About() {
  return (
    <section className="section page-section">
      <div className="about-grid">
        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&w=1200&q=80"
            alt="Travelers"
          />
        </div>

        <div className="about-content">
          <span className="section-label">
            ABOUT TRAVELEASE
          </span>

          <h1>
            We believe travel should be unforgettable.
          </h1>

          <p>
            TravelEase is a modern travel booking platform
            created to make discovering and planning trips
            easier.
          </p>

          <p>
            From relaxing beach holidays to exciting
            mountain adventures, we help travelers discover
            experiences that match their interests and
            budgets.
          </p>

          <div className="about-points">
            <div>
              <strong>01</strong>
              <span>Trusted travel partners</span>
            </div>

            <div>
              <strong>02</strong>
              <span>Affordable packages</span>
            </div>

            <div>
              <strong>03</strong>
              <span>Dedicated customer support</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mission">
        <h2>Our Mission</h2>
        <p>
          To make travel accessible, enjoyable and
          stress-free for everyone.
        </p>
      </div>
    </section>
  );
}

export default About;