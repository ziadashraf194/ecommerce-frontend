import { Navigate } from "react-router-dom";
import { getToken, getUser } from "../services/auth";

const ProtectedRoute = ({ children, requiredRole }) => {
  const token = getToken();
  const user = getUser();

  if (!token || !user) {
    return <Navigate to="/auth" replace />;
  }

  if (requiredRole && user.role !== requiredRole) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;