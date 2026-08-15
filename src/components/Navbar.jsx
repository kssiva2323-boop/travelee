import { NavLink } from "react-router-dom";
import { useBooking } from "../context/BookingContext";

function Navbar() {
  const { bookings } = useBooking();

  return (
    <header className="navbar">
      <div className="nav-container">
        <NavLink to="/" className="logo">
          ✈️ Travel<span>Ease</span>
        </NavLink>

        <nav>
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/destinations"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            Destinations
          </NavLink>

          <NavLink
            to="/packages"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            Packages
          </NavLink>

          <NavLink
            to="/bookings"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            Bookings
            {bookings.length > 0 && (
              <span className="booking-count">{bookings.length}</span>
            )}
          </NavLink>

          <NavLink
            to="/about"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            About
          </NavLink>

          <NavLink
            to="/contact"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            Contact
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;