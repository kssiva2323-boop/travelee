import { Link } from "react-router-dom";

function NotFound() {
  return (
    <section className="not-found">
      <div>
        <span>404</span>
        <h1>Page Not Found</h1>

        <p>
          Sorry, the page you're looking for doesn't exist.
        </p>

        <Link to="/" className="btn">
          Back to Home
        </Link>
      </div>
    </section>
  );
}

export default NotFound;