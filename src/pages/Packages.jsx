import { NavLink, Outlet } from "react-router-dom";

function Packages() {
  return (
    <section className="section page-section">
      <div className="section-heading">
        <span>TRAVEL PACKAGES</span>
        <h1>Choose Your Experience</h1>
        <p>
          Select a package category to explore our trips.
        </p>
      </div>

      <div className="package-tabs">
        <NavLink to="/packages/domestic">
          🇮🇳 Domestic
        </NavLink>

        <NavLink to="/packages/international">
          🌍 International
        </NavLink>

        <NavLink to="/packages/adventure">
          🏔️ Adventure
        </NavLink>
      </div>

      <Outlet />
    </section>
  );
}

export default Packages;