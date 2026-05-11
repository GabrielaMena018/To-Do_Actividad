import { useState, useEffect, useCallback } from "react";
import { useAuth } from "../contexts/authContext.jsx";

const useTasks = () => {
  const { authFetch, API } = useAuth();
  const [tasks,   setTasks]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState(null);

  // ── Cargar tareas ─────────────────────────────────────────────────────────
  // filters: { completed?: "true"|"false", priority?: "low"|"medium"|"high" }
  const fetchTasks = useCallback(async (filters = {}) => {
    setLoading(true); setError(null);
    try {
      const q = new URLSearchParams();
      if (filters.completed !== undefined && filters.completed !== "") q.set("completed", filters.completed);
      if (filters.priority)   q.set("priority", filters.priority);

      const r = await authFetch(`${API}/tasks?${q.toString()}`);
      if (!r) return; // authFetch retorna null si hubo logout forzado
      const d = await r.json();
      if (r.ok) setTasks(d.data || []);
      else      setError(d.message || "Error al cargar las tareas");
    } catch {
      setError("Sin conexión con el servidor");
    } finally {
      setLoading(false);
    }
  }, [authFetch, API]);

  useEffect(() => { fetchTasks(); }, [fetchTasks]);

  // ── Crear tarea ────────────────────────────────────────────────────────────
  // body: { title, description, priority, dueDate }
  const createTask = async (body) => {
    try {
      const r = await authFetch(`${API}/tasks`, { method: "POST", body: JSON.stringify(body) });
      if (!r) return { success: false, message: "Sesión expirada" };
      const d = await r.json();
      if (r.ok) { setTasks(prev => [d.data, ...prev]); return { success: true }; }
      return { success: false, message: d.message };
    } catch { return { success: false, message: "Error al crear la tarea" }; }
  };

  // ── Actualizar tarea ───────────────────────────────────────────────────────
  const updateTask = async (id, body) => {
    try {
      const r = await authFetch(`${API}/tasks/${id}`, { method: "PUT", body: JSON.stringify(body) });
      if (!r) return { success: false, message: "Sesión expirada" };
      const d = await r.json();
      if (r.ok) {
        setTasks(prev => prev.map(t => t._id === id ? d.data : t));
        return { success: true };
      }
      return { success: false, message: d.message };
    } catch { return { success: false, message: "Error al actualizar" }; }
  };

  // ── Eliminar tarea ─────────────────────────────────────────────────────────
  const deleteTask = async (id) => {
    try {
      const r = await authFetch(`${API}/tasks/${id}`, { method: "DELETE" });
      if (!r) return { success: false, message: "Sesión expirada" };
      const d = await r.json();
      if (r.ok) { setTasks(prev => prev.filter(t => t._id !== id)); return { success: true }; }
      return { success: false, message: d.message };
    } catch { return { success: false, message: "Error al eliminar" }; }
  };

  // ── Toggle completado (optimistic update) ─────────────────────────────────
  const toggleTask = async (id) => {
    setTasks(prev => prev.map(t => t._id === id ? { ...t, completed: !t.completed } : t));
    try {
      const r = await authFetch(`${API}/tasks/${id}/toggle`, { method: "PATCH" });
      if (!r) { setTasks(prev => prev.map(t => t._id === id ? { ...t, completed: !t.completed } : t)); return; }
      const d = await r.json();
      if (!r.ok) { // Revertir si el servidor falló
        setTasks(prev => prev.map(t => t._id === id ? { ...t, completed: !t.completed } : t));
        setError(d.message);
      }
    } catch {
      setTasks(prev => prev.map(t => t._id === id ? { ...t, completed: !t.completed } : t));
    }
  };

  return { tasks, loading, error, fetchTasks, createTask, updateTask, deleteTask, toggleTask };
};

export default useTasks;
