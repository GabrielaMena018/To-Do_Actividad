const ConfirmModal = ({ message, onConfirm, onCancel }) => (
    <div onClick={onCancel} style={{
      position: "fixed", inset: 0, zIndex: 300,
      background: "rgba(0,0,0,.35)", backdropFilter: "blur(5px)",
      display: "flex", alignItems: "center", justifyContent: "center", padding: 16,
    }}>
      <div onClick={e => e.stopPropagation()} className="anim-scale" style={{
        background: "var(--white)", borderRadius: "var(--r3)",
        padding: "32px 28px", maxWidth: 380, width: "100%",
        boxShadow: "var(--s3)", textAlign: "center",
      }}>
        <div style={{
          width: 56, height: 56, borderRadius: "50%",
          background: "var(--red-soft)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: "1.6rem", margin: "0 auto 16px",
        }}>🗑️</div>
        <h3 style={{ fontSize: "1rem", fontWeight: 700, marginBottom: 8 }}>¿Eliminar tarea?</h3>
        <p style={{ fontSize: ".86rem", color: "var(--txt2)", marginBottom: 24 }}>
          {message || "Esta acción no se puede deshacer."}
        </p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
          <button onClick={onCancel} style={{
            padding: "10px 22px", borderRadius: "var(--r1)",
            border: "1px solid var(--border)", background: "transparent",
            color: "var(--txt2)", fontWeight: 500, fontSize: ".9rem",
          }}>
            Cancelar
          </button>
          <button onClick={onConfirm} style={{
            padding: "10px 22px", borderRadius: "var(--r1)",
            border: "none", background: "var(--red-dark)",
            color: "white", fontWeight: 700, fontSize: ".9rem",
          }}>
            Sí, eliminar
          </button>
        </div>
      </div>
    </div>
  );
  
  export default ConfirmModal;