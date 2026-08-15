import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";

import useFetch from "../hooks/useFetch";
import DestinationCard from "../components/DestinationCard";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";

const API_URL =
  "https://dummyjson.com/products?limit=20";

function Destinations() {
  const [searchParams, setSearchParams] =
    useSearchParams();

  const search = searchParams.get("search") || "";
  const category = searchParams.get("category") || "all";

  const { data, loading, error } = useFetch(API_URL);

  const destinations = useMemo(() => {
    if (!data.products) return [];

    return data.products.map((item, index) => ({
      id: item.id,
      title: item.title,
      location:
        index % 3 === 0
          ? "Goa, India"
          : index % 3 === 1
          ? "Kerala, India"
          : "Dubai, UAE",
      category:
        index % 3 === 0
          ? "beach"
          : index % 3 === 1
          ? "nature"
          : "city",
      price: 12000 + item.price * 100,
      image:
        item.thumbnail ||
        "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1000&q=80",
      description:
        "Discover amazing experiences, beautiful views and unforgettable moments.",
    }));
  }, [data]);

  const filteredDestinations = destinations.filter(
    (destination) => {
      const matchesSearch =
        destination.title
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        destination.location
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesCategory =
        category === "all" ||
        destination.category === category;

      return matchesSearch && matchesCategory;
    }
  );

  const handleSearch = (event) => {
    const value = event.target.value;

    const params = new URLSearchParams(searchParams);

    if (value) {
      params.set("search", value);
    } else {
      params.delete("search");
    }

    setSearchParams(params);
  };

  const handleCategory = (event) => {
    const value = event.target.value;

    const params = new URLSearchParams(searchParams);

    if (value === "all") {
      params.delete("category");
    } else {
      params.set("category", value);
    }

    setSearchParams(params);
  };

  return (
    <section className="section page-section">
      <div className="section-heading">
        <span>EXPLORE</span>
        <h1>Discover Destinations</h1>
        <p>
          Find your next unforgettable destination.
        </p>
      </div>

      <div className="filters">
        <input
          type="text"
          placeholder="🔍 Search destinations..."
          value={search}
          onChange={handleSearch}
        />

        <select
          value={category}
          onChange={handleCategory}
        >
          <option value="all">All Categories</option>
          <option value="beach">Beach</option>
          <option value="nature">Nature</option>
          <option value="city">City</option>
        </select>
      </div>

      {loading && <Loading />}

      {error && <ErrorMessage message={error} />}

      {!loading &&
        !error &&
        filteredDestinations.length === 0 && (
          <div className="empty-state">
            <h3>No destinations found</h3>
            <p>Try another search term or category.</p>
          </div>
        )}

      {!loading && !error && (
        <div className="card-grid">
          {filteredDestinations.map((destination) => (
            <DestinationCard
              key={destination.id}
              destination={destination}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default Destinations;