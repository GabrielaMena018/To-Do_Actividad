const AuthCard = ({ children, maxWidth = 420, icon, title, subtitle }) => (
    <div style={{
      minHeight: "100vh", background: "var(--bg)",
      display: "flex", alignItems: "center", justifyContent: "center",
      padding: "24px",
    }}>
      {/* Decoración de fondo */}
      <div style={{ position: "fixed", inset: 0, pointerEvents: "none", overflow: "hidden", zIndex: 0 }}>
        <div style={{ position: "absolute", top: "-120px", right: "-80px", width: 340, height: 340, borderRadius: "50%", background: "radial-gradient(circle, rgba(139,92,246,.1) 0%, transparent 70%)" }} />
        <div style={{ position: "absolute", bottom: "-80px", left: "-60px",  width: 260, height: 260, borderRadius: "50%", background: "radial-gradient(circle, rgba(244,114,182,.08) 0%, transparent 70%)" }} />
      </div>
  
      <div className="anim-up" style={{
        position: "relative", zIndex: 1,
        background: "var(--white)",
        borderRadius: "var(--r4)",
        padding: "40px 36px",
        width: "100%", maxWidth,
        boxShadow: "var(--s3)",
        border: "1px solid var(--border)",
      }}>
        {/* Cabecera con ícono, título y subtítulo */}
        {(icon || title) && (
          <div style={{ textAlign: "center", marginBottom: 28 }}>
            {icon && <div style={{ fontSize: "2.8rem", marginBottom: 10 }}>{icon}</div>}
            {title && <h1 style={{ fontSize: "1.45rem", fontWeight: 700, color: "var(--pink)", marginBottom: 4 }}>{title}</h1>}
            {subtitle && <p style={{ color: "var(--txt2)", fontSize: ".88rem", lineHeight: 1.6 }}>{subtitle}</p>}
          </div>
        )}
        {children}
      </div>
    </div>
  );
  
  export default AuthCard;
      