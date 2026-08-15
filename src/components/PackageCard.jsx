import { Link } from "react-router-dom";

function PackageCard({ packageItem }) {
  return (
    <article className="package-card">
      <img
        src={packageItem.image}
        alt={packageItem.title}
      />

      <div className="card-content">
        <span className="category">
          {packageItem.category}
        </span>

        <h3>{packageItem.title}</h3>

        <p>📍 {packageItem.location}</p>

        <p>🕒 {packageItem.duration}</p>

        <p>{packageItem.description}</p>

        <div className="card-bottom">
          <strong>
            ₹{packageItem.price.toLocaleString()}
          </strong>

          <Link
            to="/bookings"
            className="btn small"
          >
            Book Now
          </Link>
        </div>
      </div>
    </article>
  );
}

export default PackageCard;