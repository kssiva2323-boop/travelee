import { useNavigate, useParams } from "react-router-dom";
import { useMemo } from "react";

import useFetch from "../hooks/useFetch";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";

function DestinationDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const {
    data,
    loading,
    error,
  } = useFetch(
    `https://dummyjson.com/products/${id}`
  );

  const destination = useMemo(() => {
    if (!data || !data.id) return null;

    return {
      id: data.id,
      title: data.title,
      description:
        "Experience beautiful landscapes, local culture, exciting activities and unforgettable memories.",
      image:
        data.thumbnail ||
        "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1200&q=80",
      price: 15000 + data.price * 100,
      location: "India",
    };
  }, [data]);

  if (loading) {
    return (
      <section className="section page-section">
        <Loading />
      </section>
    );
  }

  if (error) {
    return (
      <section className="section page-section">
        <ErrorMessage message={error} />
      </section>
    );
  }

  if (!destination) {
    return (
      <section className="section page-section">
        <h2>Destination not found</h2>
      </section>
    );
  }

  return (
    <section className="details-section">
      <div className="details-image">
        <img
          src={destination.image}
          alt={destination.title}
        />
      </div>

      <div className="details-content">
        <span className="category">
          DESTINATION #{id}
        </span>

        <h1>{destination.title}</h1>

        <p className="location">
          📍 {destination.location}
        </p>

        <p>
          {destination.description}
        </p>

        <div className="details-price">
          ₹{destination.price.toLocaleString()}
          <small> / person</small>
        </div>

        <div className="details-actions">
          <button
            className="btn"
            onClick={() => navigate("/bookings")}
          >
            Book This Trip
          </button>

          <button
            className="btn outline dark"
            onClick={() => navigate(-1)}
          >
            ← Go Back
          </button>
        </div>
      </div>
    </section>
  );
}

export default DestinationDetails;