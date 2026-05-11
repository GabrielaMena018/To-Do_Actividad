const OtpInput = ({ value = "", onChange }) => {
    const digits = Array.from({ length: 6 }, (_, i) => value[i] || "");
  
    const handle = (i, char) => {
      // Solo dígitos
      const d = char.replace(/\D/g, "").slice(-1);
      const next = [...digits];
      next[i] = d;
      onChange(next.join(""));
      // Avanzar foco automáticamente
      if (d) {
        const el = document.getElementById(`otp-${i + 1}`);
        if (el) el.focus();
      }
    };
  
    const handleKey = (i, e) => {
      if (e.key === "Backspace" && !digits[i]) {
        const el = document.getElementById(`otp-${i - 1}`);
        if (el) el.focus();
      }
    };
  
    const handlePaste = (e) => {
      e.preventDefault();
      const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
      onChange(pasted.padEnd(6, "").slice(0, 6));
      // Enfocar el último campo llenado
      const el = document.getElementById(`otp-${Math.min(pasted.length, 5)}`);
      if (el) el.focus();
    };
  
    return (
      <div style={{ display: "flex", gap: 10, justifyContent: "center" }}>
        {digits.map((d, i) => (
          <input
            key={i}
            id={`otp-${i}`}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={d}
            onChange={e => handle(i, e.target.value)}
            onKeyDown={e => handleKey(i, e)}
            onPaste={handlePaste}
            style={{
              width: 48, height: 56,
              textAlign: "center",
              fontSize: "1.5rem", fontWeight: 700,
              borderRadius: "var(--r2)",
              border: `2px solid ${d ? "var(--primary)" : "var(--border)"}`,
              background: d ? "var(--primary-soft)" : "var(--white)",
              color: "var(--primary-dark)",
              boxShadow: d ? "0 0 0 3px rgba(139,92,246,.15)" : "none",
              transition: "var(--t)",
              outline: "none",
            }}
            onFocus={e => { e.target.style.borderColor = "var(--primary)"; e.target.style.boxShadow = "0 0 0 3px rgba(139,92,246,.15)"; }}
            onBlur={e  => { e.target.style.borderColor = d ? "var(--primary)" : "var(--border)"; e.target.style.boxShadow = d ? "0 0 0 3px rgba(139,92,246,.15)" : "none"; }}
          />
        ))}
      </div>
    );
  };
  
  export default OtpInput;
  