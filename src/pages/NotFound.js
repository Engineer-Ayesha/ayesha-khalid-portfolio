import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

function NotFound() {
  return (
    <main className="not-found-page">
      <div className="not-found-container">
        <p className="section-eyebrow">404 — PAGE NOT FOUND</p>

        <h1>
          Looks like you've
          <span>taken a wrong turn.</span>
        </h1>

        <p className="not-found-description">
          The page you're looking for doesn't exist or may have been moved.
          Let's get you back to somewhere useful.
        </p>

        <div className="not-found-actions">
          <Link to="/" className="not-found-home">
            <ArrowLeft size={18} />
            Back to Home
          </Link>

          <Link to="/projects" className="not-found-work">
            View My Work
            <ArrowUpRight size={18} />
          </Link>
        </div>

        <div className="not-found-number">404</div>
      </div>
    </main>
  );
}

export default NotFound;