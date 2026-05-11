import { Navigate } from "react-router-dom";
import { useAuth } from "../contexts/authContext.jsx";

const Spinner = () => (
  <div style={{
    minHeight: "100vh", background: "var(--bg)",
    display: "flex", flexDirection: "column",
    alignItems: "center", justifyContent: "center", gap: 14,
  }}>
    <div style={{
      width: 44, height: 44, borderRadius: "50%",
      border: "4px solid var(--border)", borderTopColor: "var(--primary)",
      animation: "spin .8s linear infinite",
    }} />
    <p style={{ color: "var(--txt2)", fontSize: ".88rem" }}>Verificando sesión…</p>
  </div>
);

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return <Spinner />;
  if (!user)   return <Navigate to="/login" replace />;
  return children;
};

export default ProtectedRoute;