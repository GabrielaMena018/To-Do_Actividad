import { Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./contexts/authContext.jsx";
import { TaskProvider } from "./contexts/taskContext.jsx";

// Páginas públicas
import Login          from "./pages/Login.jsx";
import Register       from "./pages/Register.jsx";
import VerifyAccount  from "./pages/VerifyAccount.jsx";
import ForgotPassword from "./pages/ForgotPasword.jsx";

// Páginas protegidas
import Dashboard from "./pages/Dashboard.jsx";
import Tasks     from "./pages/Tasks.jsx";

// Guardia de rutas privadas
import ProtectedRoute from "./components/ProtectedRoute.jsx";

const App = () => (
  <AuthProvider>
    <TaskProvider>
      <Routes>
        {/* Raíz → dashboard */}
        <Route path="/" element={<Navigate to="/dashboard" replace />} />

        {/* ── Rutas públicas ─────────────────────────────────────────────── */}
        <Route path="/login"           element={<Login />} />
        <Route path="/register"        element={<Register />} />
        <Route path="/verify-account"  element={<VerifyAccount />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />

        {/* ── Rutas protegidas ───────────────────────────────────────────── */}
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/tasks"     element={<ProtectedRoute><Tasks /></ProtectedRoute>} />

        {/* 404 → login */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </TaskProvider>
  </AuthProvider>
);

export default App;