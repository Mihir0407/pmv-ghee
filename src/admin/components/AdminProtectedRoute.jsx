
import { Navigate } from "react-router-dom";

function AdminProtectedRoute({ children }) {
  const isLoggedIn =
    sessionStorage.getItem("pmv-admin-auth") === "true";

  if (!isLoggedIn) {
    return <Navigate to="/admin/login" replace />;
  }

  return children;
}

export default AdminProtectedRoute;
