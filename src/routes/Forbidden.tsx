import { Link } from "react-router";

export const Forbidden = () => {
  return (
    <div className="page">
      <h2>Nice try!</h2>
      <p>Please login to access this page.</p>
      <Link to="/">Back to Home</Link>
    </div>
  );
};
