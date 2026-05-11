import { useState } from "react";
import Navbar       from "../components/Navbar.jsx";
import TaskCard     from "../components/tasks/TaskCard.jsx";
import TaskForm     from "../components/tasks/TaskForm.jsx";
import ConfirmModal from "../components/ui/ConfirmModal.jsx";
import Toast        from "../components/ui/Toast.jsx";
import { useTaskContext } from "../contexts/taskContext.jsx";

const Tasks = () => {
  const { tasks, loading, error, createTask, updateTask, deleteTask, updateStatus, stats } = useTaskContext();

  const [showForm,     setShowForm]     = useState(false);
  const [taskToEdit,   setTaskToEdit]   = useState(null);
  const [taskToDelete, setTaskToDelete] = useState(null);
  const [toast,        setToast]        = useState(null);

  const notify = (type, message) => setToast({ type, message });

  const handleCreate = async (data) => {
    const r = await createTask(data);
    if (r.success) notify("success", "✨ Tarea creada");
    return r;
  };

  const handleUpdate = async (data) => {
    const r = await updateTask(taskToEdit._id, data);
    if (r.success) { notify("success", "✅ Tarea actualizada"); setTaskToEdit(null); }
    return r;
  };

  const handleDelete = async () => {
    const r = await deleteTask(taskToDelete);
    if (r.success) notify("success", "🗑️ Tarea eliminada");
    else           notify("error",   r.message);
    setTaskToDelete(null);
  };

  const progress = stats.total ? Math.round((stats.completado / stats.total) * 100) : 0;

  return (
    <div className="min-h-screen bg-[#f4f0fb]">
      <Navbar />

      <main className="max-w-2xl mx-auto px-4 py-7 pb-20">

        {/* Cabecera */}
        <div className="flex flex-wrap items-start justify-between gap-3 mb-6">
          <div>
            <h1 className="text-2xl font-extrabold text-[#1e1b4b]">Mis tareas</h1>
            <p className="text-sm text-gray-500 mt-0.5">
              {stats.pendiente} pendiente{stats.pendiente !== 1 ? "s" : ""} ·{" "}
              {stats.enProgreso} en progreso ·{" "}
              {stats.completado} completada{stats.completado !== 1 ? "s" : ""}
            </p>
          </div>
          <button
            onClick={() => { setTaskToEdit(null); setShowForm(true); }}
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-br from-purple-500 to-purple-700 text-white font-bold text-sm shadow-lg shadow-purple-200 hover:-translate-y-0.5 transition-all duration-200"
          >
            <span className="text-lg leading-none">＋</span>
            Nueva tarea
          </button>
        </div>

        {/* Barra de progreso */}
        {stats.total > 0 && (
          <div className="bg-white rounded-2xl px-5 py-4 mb-4 shadow-s1 border border-[#e2d9f3]">
            <div className="flex justify-between text-xs text-gray-500 mb-2">
              <span>Progreso general</span>
              <strong className="text-purple-600">{progress}%</strong>
            </div>
            <div className="h-2 bg-[#e2d9f3] rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${progress}%`,
                  background: "linear-gradient(90deg, #34d399, #8b5cf6)",
                }}
              />
            </div>
            <div className="flex flex-wrap gap-4 mt-3">
              {[
                { label: "Total",       value: stats.total,      color: "bg-purple-400" },
                { label: "Pendientes",  value: stats.pendiente,  color: "bg-yellow-400" },
                { label: "En progreso", value: stats.enProgreso, color: "bg-purple-200" },
                { label: "Completadas", value: stats.completado, color: "bg-green-400"  },
              ].map(s => (
                <div key={s.label} className="flex items-center gap-1.5">
                  <span className={`w-2 h-2 rounded-full ${s.color}`} />
                  <span className="text-xs text-gray-500">{s.label}:</span>
                  <strong className="text-xs text-[#1e1b4b]">{s.value}</strong>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Cargando */}
        {loading && (
          <div className="flex flex-col items-center py-16 gap-3">
            <div className="w-9 h-9 rounded-full border-4 border-[#e2d9f3] border-t-purple-500 animate-spin" />
            <p className="text-sm text-gray-400">Cargando tareas…</p>
          </div>
        )}

        {/* Error */}
        {error && !loading && (
          <div className="bg-red-50 border border-red-200 text-red-600 rounded-xl px-4 py-3 text-sm mb-4">
            ⚠️ {error}
          </div>
        )}

        {/* Lista */}
        {!loading && (
          <div className="flex flex-col gap-3">
            {tasks.length === 0 ? (
              <div className="text-center py-16 text-gray-400">

                <p className="font-bold text-[#1e1b4b] text-base mb-1">¡Aún no tienes tareas!</p>
                <p className="text-sm">Crea tu primera tarea con el botón de arriba </p>
              </div>
            ) : tasks.map(t => (
              <TaskCard
                key={t._id}
                task={t}
                onStatusChange={(id, status) => updateStatus(id, status)}
                onEdit={task => { setTaskToEdit(task); setShowForm(true); }}
                onDelete={id => setTaskToDelete(id)}
              />
            ))}
          </div>
        )}
      </main>

      {showForm && (
        <TaskForm
          onClose={() => { setShowForm(false); setTaskToEdit(null); }}
          onSubmit={taskToEdit ? handleUpdate : handleCreate}
          taskToEdit={taskToEdit}
        />
      )}
      {taskToDelete && (
        <ConfirmModal
          message="La tarea se eliminará de forma permanente."
          onConfirm={handleDelete}
          onCancel={() => setTaskToDelete(null)}
        />
      )}
      <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
};

export default Tasks;