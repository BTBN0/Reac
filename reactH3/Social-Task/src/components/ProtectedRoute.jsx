import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  const { isLoggedIn } = useSelector((state) => state.auth);

  // Login хийгээгүй бол login page руу буцаана
  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }

  // Login хийсэн бол доторх page-г гаргана
  return children;
}
