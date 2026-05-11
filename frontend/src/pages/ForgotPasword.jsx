import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/authContext.jsx";
import AuthCard   from "../components/auth/AuthCard.jsx";
import FormInput  from "../components/auth/FormInput.jsx";
import PrimaryBtn from "../components/auth/PrimaryBtn.jsx";
import AlertBox   from "../components/auth/AlertBox.jsx";

// Mismo array que tienes en authContext — cámbialo a tus usuarios reales
const USERS = [
  { id: "1", name: "María García", email: "maria@mail.com", password: "1234" },
  { id: "2", name: "Carlos López", email: "carlos@mail.com", password: "abcd" },
]

const ForgotPassword = () => {
  const navigate = useNavigate();

  const [email,   setEmail]   = useState("");
  const [error,   setError]   = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = e => {
    e.preventDefault();
    setError(""); setSuccess("");

    const found = USERS.find(u => u.email === email.trim().toLowerCase());

    if (!found) {
      setError("No existe una cuenta con ese correo.");
      return;
    }

    // Sin backend no puedes enviar email real,
    // solo le muestras su contraseña actual como recordatorio
    setSuccess(`Tu contraseña es: ${found.password}`);
  };

  return (
    <AuthCard maxWidth={460}>
      <div style={{ textAlign: "center", marginBottom: 20 }}>
        <div style={{
          width: 64, height: 64, borderRadius: "50%",
          background: "var(--primary-soft)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: "1.8rem", margin: "0 auto 12px",
        }}>
          🔑
        </div>
        <h1 style={{ fontSize: "1.3rem", fontWeight: 700, color: "var(--pink)", marginBottom: 4 }}>
          Recuperar contraseña
        </h1>
        <p style={{ color: "var(--txt2)", fontSize: ".86rem" }}>
          Ingresa tu email y te mostraremos tu contraseña
        </p>
      </div>

      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <FormInput
          label="Correo electrónico"
          type="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          placeholder="tu@correo.com"
          required
        />

        <AlertBox type="error"   message={error}   />
        <AlertBox type="success" message={success} />

        <PrimaryBtn>Recuperar contraseña</PrimaryBtn>
      </form>

      <div style={{ marginTop: 20, textAlign: "center" }}>
        <Link to="/login" style={{ fontSize: ".82rem", color: "var(--txt2)" }}>
          ← Volver al inicio de sesión
        </Link>
      </div>
    </AuthCard>
  );
};

export default ForgotPassword;