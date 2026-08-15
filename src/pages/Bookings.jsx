import { useId, useRef, useState } from "react";
import { useBooking } from "../context/BookingContext";

function Bookings() {
  const { bookings, addBooking, removeBooking } =
    useBooking();

  const nameId = useId();
  const emailId = useId();
  const phoneId = useId();

  const nameRef = useRef(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    destination: "",
    date: "",
    travelers: "1",
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const validate = () => {
    const newErrors = {};

    if (!form.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)
    ) {
      newErrors.email = "Enter a valid email";
    }

    if (!form.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^\d{10}$/.test(form.phone)) {
      newErrors.phone =
        "Enter a valid 10-digit phone number";
    }

    if (!form.destination) {
      newErrors.destination =
        "Please select a destination";
    }

    if (!form.date) {
      newErrors.date = "Please select a travel date";
    }

    return newErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const validationErrors = validate();

    setErrors(validationErrors);
    setSuccess("");

    if (Object.keys(validationErrors).length > 0) {
      if (validationErrors.name) {
        nameRef.current?.focus();
      }

      return;
    }

    addBooking({
      id: Date.now(),
      ...form,
    });

    setSuccess(
      "🎉 Booking request submitted successfully!"
    );

    setForm({
      name: "",
      email: "",
      phone: "",
      destination: "",
      date: "",
      travelers: "1",
    });

    setErrors({});
  };

  return (
    <section className="section page-section">
      <div className="section-heading">
        <span>BOOK YOUR TRIP</span>
        <h1>Plan Your Journey</h1>
        <p>
          Fill in the details below and our travel team
          will contact you.
        </p>
      </div>

      <div className="booking-layout">
        <form
          className="booking-form"
          onSubmit={handleSubmit}
        >
          {success && (
            <div className="success-box">
              {success}
            </div>
          )}

          <div className="form-group">
            <label htmlFor={nameId}>
              Full Name
            </label>

            <input
              id={nameId}
              ref={nameRef}
              name="name"
              type="text"
              placeholder="Enter your full name"
              value={form.name}
              onChange={handleChange}
            />

            {errors.name && (
              <span className="field-error">
                {errors.name}
              </span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor={emailId}>
              Email Address
            </label>

            <input
              id={emailId}
              name="email"
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={handleChange}
            />

            {errors.email && (
              <span className="field-error">
                {errors.email}
              </span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor={phoneId}>
              Phone Number
            </label>

            <input
              id={phoneId}
              name="phone"
              type="tel"
              placeholder="10-digit phone number"
              value={form.phone}
              onChange={handleChange}
            />

            {errors.phone && (
              <span className="field-error">
                {errors.phone}
              </span>
            )}
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Destination</label>

              <select
                name="destination"
                value={form.destination}
                onChange={handleChange}
              >
                <option value="">
                  Select destination
                </option>

                <option value="Goa">
                  Goa
                </option>

                <option value="Kerala">
                  Kerala
                </option>

                <option value="Manali">
                  Manali
                </option>

                <option value="Dubai">
                  Dubai
                </option>

                <option value="Paris">
                  Paris
                </option>
              </select>

              {errors.destination && (
                <span className="field-error">
                  {errors.destination}
                </span>
              )}
            </div>

            <div className="form-group">
              <label>Travel Date</label>

              <input
                type="date"
                name="date"
                value={form.date}
                onChange={handleChange}
              />

              {errors.date && (
                <span className="field-error">
                  {errors.date}
                </span>
              )}
            </div>
          </div>

          <div className="form-group">
            <label>Number of Travelers</label>

            <select
              name="travelers"
              value={form.travelers}
              onChange={handleChange}
            >
              <option value="1">1 Traveler</option>
              <option value="2">2 Travelers</option>
              <option value="3">3 Travelers</option>
              <option value="4">4 Travelers</option>
              <option value="5">5+ Travelers</option>
            </select>
          </div>

          <button
            type="submit"
            className="btn full"
          >
            Submit Booking
          </button>
        </form>

        <aside className="booking-info">
          <h2>Why book with us?</h2>

          <div>
            <span>✓</span>
            <p>Personalized travel planning</p>
          </div>

          <div>
            <span>✓</span>
            <p>Competitive prices</p>
          </div>

          <div>
            <span>✓</span>
            <p>Verified travel partners</p>
          </div>

          <div>
            <span>✓</span>
            <p>24/7 customer support</p>
          </div>
        </aside>
      </div>

      {bookings.length > 0 && (
        <div className="saved-bookings">
          <h2>Your Booking Requests</h2>

          {bookings.map((booking) => (
            <div
              className="booking-item"
              key={booking.id}
            >
              <div>
                <strong>{booking.name}</strong>
                <p>
                  {booking.destination} •{" "}
                  {booking.date} •{" "}
                  {booking.travelers} traveler(s)
                </p>
              </div>

              <button
                className="delete-btn"
                onClick={() =>
                  removeBooking(booking.id)
                }
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default Bookings;