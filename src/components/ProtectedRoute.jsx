import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// role="candidate" ya role="employer" do to sirf wahi role page khol sakta hai
function ProtectedRoute({ children, role }) {
  const { user } = useAuth();
  const location = useLocation();

  if (!user) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }

  if (role && user.role !== role) {
    return (
      <Navigate
        to={user.role === "employer" ? "/employer-dashboard" : "/candidate-dashboard"}
        replace
      />
    );
  }

  return children;
}

export default ProtectedRoute;
