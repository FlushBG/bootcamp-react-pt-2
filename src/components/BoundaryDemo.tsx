import { useState } from "react";
import "../styles/BoundaryDemo.scss";

const DestructiveComponent = () => {
  throw new Error("Blue screen of death");
};

export const BoundaryDemo = () => {
  const [showError, setShowError] = useState(false);
  return (
    <div className="card">
      {showError ? (
        <DestructiveComponent />
      ) : (
        <button onClick={() => setShowError(true)}>Throw error</button>
      )}
    </div>
  );
};

type ErrorFallbackProps = {
  error: Error;
  resetErrorBoundary: () => void;
};

export const ErrorFallback = ({
  error,
  resetErrorBoundary,
}: ErrorFallbackProps) => {
  return (
    <div className="card error">
      <h4>Boundary caught an error!</h4>
      <p>Message: {error.message}</p>
      <button onClick={resetErrorBoundary}>Try Again</button>
    </div>
  );
};
