import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

import AuthCard      from "../components/auth/AuthCard.jsx";
import OtpInput      from "../components/auth/OtpInput.jsx";
import PrimaryBtn    from "../components/auth/PrimaryBtn.jsx";
import AlertBox      from "../components/auth/AlertBox.jsx";

const VerifyAccount = () => {
  const { API } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // El email llega desde la navegación anterior
  const email = location.state?.email;
  if (!email) { navigate("/register"); return null; }

  const [code, setCode]       = useState("");
  const [error, setError]     = useState("");
  const [info, setInfo]       = useState("");
  const [loading, setLoading] = useState(false);
  const [countdown, setCountdown] = useState(0); // segundos hasta poder reenviar

  // Cuenta atrás para reenviar
  useEffect(() => {
    if (countdown <= 0) return;
    const t = setTimeout(() => setCountdown(c => c - 1), 1000);
    return () => clearTimeout(t);
  }, [countdown]);

  // ── Verificar código ──────────────────────────────────────────────────────
  const handleVerify = async e => {
    e.preventDefault();
    if (code.length !== 6) { setError("Ingresa los 6 dígitos del código"); return; }
    setError(""); setLoading(true);

    try {
      const r = await fetch(`${API}/register/verify`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, code }),
      });
      const d = await r.json();

      if (r.ok) {
        navigate("/login", { state: { message: "🎉 ¡Cuenta verificada! Ya puedes iniciar sesión." } });
      } else {
        setError(d.message || "Código incorrecto");
        setCode(""); // Limpiamos los campos para reintentar
      }
    } catch {
      setError("Sin conexión con el servidor");
    } finally {
      setLoading(false);
    }
  };

  // ── Reenviar código ───────────────────────────────────────────────────────
  const handleResend = async () => {
    setError(""); setInfo("Enviando…");
    try {
      await fetch(`${API}/register/resend`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      setInfo("✉️ Código reenviado. Revisa tu correo.");
      setCountdown(60); // espera 60 s antes de poder reenviar de nuevo
      setCode("");
    } catch {
      setError("Error al reenviar. Intenta de nuevo.");
    }
  };

  return (
    <AuthCard maxWidth={460}>
      {/* Envelope animado */}
      <div style={{ textAlign: "center", marginBottom: 24 }}>
        <div style={{
          width: 72, height: 72, borderRadius: "50%",
          background: "var(--primary-soft)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: "2rem", margin: "0 auto 14px",
          boxShadow: "0 0 0 8px rgba(139,92,246,.08)",
        }}>
          📬
        </div>
        <h1 style={{ fontSize: "1.35rem", fontWeight: 700, color: "var(--primary-dark)", marginBottom: 6 }}>
          Verifica tu correo
        </h1>
        <p style={{ color: "var(--txt2)", fontSize: ".88rem", lineHeight: 1.6 }}>
          Enviamos un código de 6 dígitos a<br />
          <strong style={{ color: "var(--txt)" }}>{email}</strong>
        </p>
      </div>

      <form onSubmit={handleVerify} style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        {/* Label del OTP */}
        <div>
          <p style={{ textAlign: "center", fontSize: ".78rem", fontWeight: 600, color: "var(--txt2)", textTransform: "uppercase", letterSpacing: ".05em", marginBottom: 12 }}>
            Ingresa el código
          </p>
          <OtpInput value={code} onChange={setCode} />
        </div>

        {/* Feedback */}
        {info  && !error && <AlertBox type="info" message={info} />}
        {error &&           <AlertBox type="error" message={error} />}

        <PrimaryBtn loading={loading} disabled={code.length !== 6}>
          Verificar cuenta ✓
        </PrimaryBtn>
      </form>

      {/* Reenviar */}
      <div style={{ marginTop: 20, textAlign: "center" }}>
        {countdown > 0 ? (
          <p style={{ fontSize: ".84rem", color: "var(--txt3)" }}>
            Puedes reenviar en <strong style={{ color: "var(--primary)" }}>{countdown}s</strong>
          </p>
        ) : (
          <button onClick={handleResend} style={{
            background: "none", border: "none", color: "var(--primary)",
            fontSize: ".84rem", fontWeight: 600, cursor: "pointer",
          }}>
            ¿No llegó? Reenviar código
          </button>
        )}
        <div style={{ marginTop: 10 }}>
          <Link to="/register" style={{ fontSize: ".8rem", color: "var(--txt3)" }}>
            ← Volver al registro
          </Link>
        </div>
      </div>
    </AuthCard>
  );
};

export default VerifyAccount;