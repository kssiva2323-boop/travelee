import { Link } from "react-router-dom";

function DestinationCard({ destination }) {
  return (
    <article className="destination-card">
      <img
        src={destination.image}
        alt={destination.title}
      />

      <div className="card-content">
        <span className="category">
          {destination.category}
        </span>

        <h3>{destination.title}</h3>

        <p>
          📍 {destination.location}
        </p>

        <p>
          {destination.description}
        </p>

        <div className="card-bottom">
          <strong>
            ₹{destination.price.toLocaleString()}
          </strong>

          <Link
            to={`/destinations/${destination.id}`}
            className="btn small"
          >
            View Details
          </Link>
        </div>
      </div>
    </article>
  );
}

export default DestinationCard;