import { Navigate } from "react-router-dom";
import { useAuth } from "../Context/AuthContext";
export default function ProtectedRoute({ children }) {
  const { isLoggedIn, loading } = useAuth();
  if (loading)
    return <div className="page-message">Checking your account...</div>;
  if (!isLoggedIn) return <Navigate to="/Login" replace />;
  return children;
}
