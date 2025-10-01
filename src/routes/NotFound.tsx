import { Link } from "react-router";

export const NotFound = () => {
  return (
    <div className="page">
      <h2>404 - Page Not Found</h2>
      <p>The page you're looking for doesn't exist.</p>
      <Link to="/">Back to Home</Link>
    </div>
  );
};
