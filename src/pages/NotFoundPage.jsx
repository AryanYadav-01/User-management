import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="state-banner empty" style={{ marginTop: 40 }}>
      <h3>Page not found</h3>
      <p>The page you're looking for doesn't exist.</p>
      <Link to="/" className="btn btn-primary btn-sm">
        Back home
      </Link>
    </div>
  );
}
