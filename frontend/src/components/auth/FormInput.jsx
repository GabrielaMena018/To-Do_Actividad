import { useState } from "react";

const FormInput = ({ label, type = "text", name, value, onChange, placeholder = "", required, autoComplete }) => {
  const [focused, setFocused]     = useState(false);
  const [showPass, setShowPass]   = useState(false);
  const isPass = type === "password";

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      {label && (
        <label style={{
          fontSize: ".78rem", fontWeight: 600, letterSpacing: ".05em",
          textTransform: "uppercase",
          color: focused ? "var(--primary)" : "var(--txt2)",
          transition: "var(--t)",
        }}>
          {label}
        </label>
      )}
      <div style={{ position: "relative" }}>
        <input
          type={isPass ? (showPass ? "text" : "password") : type}
          name={name} value={value} onChange={onChange}
          placeholder={placeholder} required={required}
          autoComplete={autoComplete}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={{
            width: "100%",
            padding: isPass ? "11px 42px 11px 14px" : "11px 14px",
            borderRadius: "var(--r1)",
            border: `1.5px solid ${focused ? "var(--primary)" : "var(--border)"}`,
            background: focused ? "var(--white)" : "var(--bg)",
            color: "var(--txt)", fontSize: ".92rem",
            boxShadow: focused ? "0 0 0 3px rgba(139,92,246,.12)" : "none",
          }}
        />
        {isPass && (
          <button type="button" onClick={() => setShowPass(p => !p)} style={{
            position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)",
            background: "none", border: "none", cursor: "pointer",
            color: "var(--txt3)", fontSize: ".95rem", padding: 2,
          }}>
          </button>
        )}
      </div>
    </div>
  );
};

export default FormInput;
