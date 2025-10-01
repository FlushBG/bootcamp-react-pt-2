import { Link, Outlet } from "react-router";
import type { User } from "../App";
import "../styles/Layout.scss";
import { BoundaryDemo, ErrorFallback } from "../components/BoundaryDemo";
import { ErrorBoundary } from "react-error-boundary";

type LayoutProps = {
  user: User | null;
  setUser: (user: User | null) => void;
};

const Login = ({ user, setUser }: LayoutProps) => {
  return (
    <>
      <div className="card login">
        {user ? <span>Hello, {user.name}</span> : <span>Not logged in</span>}
        <button
          onClick={() => {
            if (user) setUser(null);
            else setUser({ id: 1, name: "User " });
          }}
        >
          {user ? "Logout" : "Login"}
        </button>
      </div>
      <div className="link-row">
        Go to a <Link to="/protected">protected route</Link>
      </div>
    </>
  );
};

export const Layout = (props: LayoutProps) => {
  return (
    <div className="app">
      <header className="header">
        <h1>React Bootcamp 2025</h1>
        <p>React Component Architecture & Design Patterns - Part 2</p>
      </header>
      <div className="container">
        <ErrorBoundary
          fallbackRender={({ error, resetErrorBoundary }) => (
            <ErrorFallback
              error={error}
              resetErrorBoundary={resetErrorBoundary}
            />
          )}
        >
          <BoundaryDemo />
        </ErrorBoundary>
        <Login {...props} />
        <Outlet />
      </div>
    </div>
  );
};
