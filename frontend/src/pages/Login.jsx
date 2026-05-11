import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../contexts/authContext.jsx";
import AuthCard   from "../components/auth/AuthCard.jsx";
import FormInput  from "../components/auth/FormInput.jsx";
import PrimaryBtn from "../components/auth/PrimaryBtn.jsx";
import AlertBox   from "../components/auth/AlertBox.jsx";

const Login = () => {
  const { login, user } = useAuth();
  const location = useLocation();

  const msg = location.state?.message || "";

  const [form,    setForm]    = useState({ email: "", password: "" });
  const [error,   setError]   = useState("");
  const [loading, setLoading] = useState(false);

  const change = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const submit = e => {
    e.preventDefault();
    setError("");
    setLoading(true);
    const result = login(form.email, form.password);
    if (!result.success) setError(result.message);
    setLoading(false);
  };

  return (
    <AuthCard icon="" title="¡Bienvenido!" subtitle="Inicia sesión para gestionar tus tareas">
      {msg && <AlertBox type="success" message={msg} />}
      {msg && <div style={{ height: 12 }} />}

      <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <FormInput label="Correo electrónico" type="email" name="email"
          value={form.email} onChange={change}
          placeholder="tu@correo.com" required autoComplete="email" />

        <FormInput label="Contraseña" type="password" name="password"
          value={form.password} onChange={change}
          placeholder="Tu contraseña" required autoComplete="current-password" />

        <div style={{ textAlign: "right", marginTop: -6 }}>
          <Link to="/forgot-password" style={{ fontSize: ".82rem", fontWeight: 600 }}>
            ¿Olvidaste tu contraseña?
          </Link>
        </div>

        <AlertBox type="error" message={error} />

        <PrimaryBtn loading={loading}>Iniciar sesión</PrimaryBtn>
      </form>

      <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "20px 0" }}>
        <div style={{ flex: 1, height: 1, background: "var(--border)" }} />
        <span style={{ fontSize: ".78rem", color: "var(--txt3)" }}>¿Nuevo aquí?</span>
        <div style={{ flex: 1, height: 1, background: "var(--border)" }} />
      </div>

      <Link to="/register" style={{
        display: "block", textAlign: "center",
        padding: "11px", borderRadius: "var(--r2)",
        border: "1.5px solid var(--border)", color: "var(--pink)",
        fontWeight: 600, fontSize: ".9rem", transition: "var(--t)",
      }}>
        Crear cuenta nueva
      </Link>
    </AuthCard>
  );
};

export default Login;