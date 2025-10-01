import { Link } from "react-router";

export const Protected = () => {
  return (
    <div className="page">
      <h2>Protected Page</h2>
      <p>You only got here because you logged in.</p>
      <Link to="/">Back to Home</Link>
    </div>
  );
};
