import { createContext, useContext, useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
 
const USERS = [
  { id: "1", name: "Gabriela Mena", email: "menagabriela045@gmail.com", password: "1234" },
  { id: "2", name: "Tyler Hui", email: "anthonytyler.hui.7@gmail.com", password: "12345" }
 
]
 
export const AuthContext = createContext(null)
export const useAuth = () => useContext(AuthContext)
 
export const AuthProvider = ({ children }) => {
  const [user,    setUser]    = useState(null)
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()
 
  useEffect(() => {
    const saved = localStorage.getItem("session")
    if (saved) setUser(JSON.parse(saved))
    setLoading(false) // ← crítico
  }, [])
 
  const login = (email, password) => {
    const found = USERS.find(
      u => u.email === email && u.password === password
    )
    if (!found) return { success: false, message: "Credenciales incorrectas" }
 
    const { password: _, ...userData } = found
    localStorage.setItem("session", JSON.stringify(userData))
    setUser(userData)
    navigate("/dashboard")
    return { success: true }
  }
 
  const logout = () => {
    localStorage.removeItem("session")
    setUser(null)
    navigate("/login")
  }
 
  return (
<AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
</AuthContext.Provider>
  )
}