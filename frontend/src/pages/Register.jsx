import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/authContext.jsx";
import AuthCard   from "../components/auth/AuthCard.jsx";
import FormInput  from "../components/auth/FormInput.jsx";
import PrimaryBtn from "../components/auth/PrimaryBtn.jsx";
import AlertBox   from "../components/auth/AlertBox.jsx";

const Register = () => {
  const { API, user } = useAuth();
  const navigate = useNavigate();
  if (user) { navigate("/tasks", { replace: true }); return null; }

  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [error, setError]     = useState("");
  const [loading, setLoading] = useState(false);

  const change = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const submit = async e => {
    e.preventDefault();
    setError("");

    if (form.password !== form.confirm) { setError("Las contraseñas no coinciden"); return; }
    if (form.password.length < 6)       { setError("La contraseña debe tener al menos 6 caracteres"); return; }

    setLoading(true);
    try {
      const r = await fetch(`${API}/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: form.name.trim(), email: form.email.trim(), password: form.password }),
      });
      const d = await r.json();

      if (r.ok || r.status === 201) {
        // Cuenta creada → ir a verificar
        navigate("/verify-account", { state: { email: form.email.trim().toLowerCase() } });
      } else {
        setError(d.message || "Error al crear la cuenta");
      }
    } catch {
      setError("Sin conexión con el servidor");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthCard icon="" title="Crear cuenta" subtitle="Completa los datos para empezar a organizar tus tareas" maxWidth={440}>
      <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: 15 }}>
        <FormInput label="Nombre completo" type="text" name="name"
          value={form.name} onChange={change} placeholder="Tu nombre" required autoComplete="name" />

        <FormInput label="Correo electrónico" type="email" name="email"
          value={form.email} onChange={change} placeholder="tu@correo.com" required autoComplete="email" />

        <FormInput label="Contraseña" type="password" name="password"
          value={form.password} onChange={change} placeholder="Mínimo 6 caracteres" required autoComplete="new-password" />

        <FormInput label="Confirmar contraseña" type="password" name="confirm"
          value={form.confirm} onChange={change} placeholder="Repite la contraseña" required autoComplete="new-password" />

        {/* Indicador de fortaleza de contraseña */}
        {form.password.length > 0 && (
          <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
            {[1,2,3].map(i => (
              <div key={i} style={{
                flex: 1, height: 4, borderRadius: 99,
                background: form.password.length >= i * 4
                  ? (i === 1 ? "var(--red)" : i === 2 ? "var(--yellow)" : "var(--green)")
                  : "var(--border)",
                transition: "var(--t)",
              }} />
            ))}
            <span style={{ fontSize: ".72rem", color: "var(--txt2)", marginLeft: 4, whiteSpace: "nowrap" }}>
              {form.password.length < 4 ? "Débil" : form.password.length < 8 ? "Media" : "Fuerte"}
            </span>
          </div>
        )}

        <AlertBox type="error" message={error} />

        <PrimaryBtn loading={loading} color="pink">Crear cuenta y verificar</PrimaryBtn>
      </form>

      <p style={{ textAlign: "center", marginTop: 20, fontSize: ".88rem", color: "var(--txt2)" }}>
        ¿Ya tienes cuenta?{" "}
        <Link to="/login" style={{ fontWeight: 600 }}>Inicia sesión</Link>
      </p>
    </AuthCard>
  );
};

export default Register;
