import { createContext, useContext, useState, useEffect } from "react"
import { useAuth } from './authContext';
 
export const TaskContext  = createContext(null)
export const useTaskContext = () => useContext(TaskContext)
 
// Guarda y lee del localStorage según el usuario logueado
const getKey   = (userId) => `tasks_${userId}`
const loadTasks = (userId) => {
  const saved = localStorage.getItem(getKey(userId))
  return saved ? JSON.parse(saved) : []
}
const saveTasks = (userId, tasks) => {
  localStorage.setItem(getKey(userId), JSON.stringify(tasks))
}
 
export const TaskProvider = ({ children }) => {
  const { user } = useAuth()
  const [tasks, setTasks] = useState([])
 
  // Cargar tareas del usuario al iniciar sesión
  useEffect(() => {
    if (user) setTasks(loadTasks(user.id))
    else      setTasks([])
  }, [user])
 
  // Cada vez que cambian las tareas, guardar en localStorage
  useEffect(() => {
    if (user) saveTasks(user.id, tasks)
  }, [tasks, user])
 
  const createTask = (data) => {
    const newTask = {
      _id:         crypto.randomUUID(), // ID único sin backend
      title:       data.title,
      description: data.description || "",
      subject:     data.subject     || "",
      priority:    data.priority    || "medium",
      dueDate:     data.dueDate     || null,
      status:      "pendiente",       // siempre empieza pendiente
      completed:   false,
      createdAt:   new Date().toISOString(),
    }
    setTasks(prev => [newTask, ...prev])
    return { success: true }
  }
 
  const updateTask = (id, data) => {
    setTasks(prev => prev.map(t =>
      t._id === id ? { ...t, ...data } : t
    ))
    return { success: true }
  }
 
  const deleteTask = (id) => {
    setTasks(prev => prev.filter(t => t._id !== id))
    return { success: true }
  }
 
  const updateStatus = (id, status) => {
    setTasks(prev => prev.map(t =>
      t._id === id
        ? { ...t, status, completed: status === "completado" }
        : t
    ))
  }
 
  const stats = {
    total:      tasks.length,
    pendiente:  tasks.filter(t => t.status === "pendiente").length,
    enProgreso: tasks.filter(t => t.status === "en progreso").length,
    completado: tasks.filter(t => t.status === "completado").length,
  }
 
  return (
<TaskContext.Provider value={{
      tasks,
      loading: false,
      error:   null,
      createTask, updateTask, deleteTask, updateStatus,
      stats,
    }}>
      {children}
</TaskContext.Provider>
  )
}