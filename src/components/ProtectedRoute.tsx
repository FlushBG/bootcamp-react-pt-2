import { Navigate } from "react-router";
import type { User } from "../App";

type ProtectedRouteProps = {
  user: User | null;
  children: React.ReactNode;
};
export const ProtectedRoute = ({ user, children }: ProtectedRouteProps) => {
  return user ? children : <Navigate to="/forbidden" />;
};
