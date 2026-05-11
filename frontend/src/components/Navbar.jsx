import { useState } from "react";
import { useAuth } from "../contexts/authContext.jsx";
import { useNavigate, useLocation } from "react-router-dom";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate  = useNavigate();
  const location  = useLocation();
  const initial   = user?.name?.[0]?.toUpperCase() || "?";
  const [open, setOpen] = useState(false); // menú móvil

  const links = [
    { path: "/dashboard", label: "Inicio",  icon: "🏠" },
    { path: "/tasks",     label: "Tareas",  icon: "📋" },
  ];

  const NavLink = ({ path, label }) => {
    const active = location.pathname === path;
    return (
      <button
        onClick={() => { navigate(path); setOpen(false); }}
        className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-all duration-200 border
          ${active
            ? "bg-pink-100 text-pink-500 border-pink-300"
            : "bg-transparent text-gray-500 border-transparent hover:bg-pink-50 hover:text-pink-400"
          }`}
      >
        {label}
      </button>
    );
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-pink-100 shadow-sm">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">

        {/* Logo */}
        <div className="flex items-center gap-2 shrink-0">

          <span className="font-extrabold text-base text-purple-700 tracking-tight hidden sm:block">
            To-Do List
          </span>
        </div>

        {/* Links desktop */}
        <div className="hidden sm:flex items-center gap-1">
          {links.map(l => <NavLink key={l.path} {...l} />)}
        </div>

        {/* Derecha: avatar + nombre + cerrar sesión */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Avatar */}
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center text-white font-bold text-sm shadow">
            {initial}
          </div>
          <span className="hidden md:block text-sm font-medium text-gray-500 max-w-[120px] truncate">
            {user?.name}
          </span>

          {/* Cerrar sesión */}
          <button
            onClick={logout}
            className="px-3 py-1.5 rounded-full text-sm font-semibold border border-pink-200 text-pink-400 bg-pink-50 hover:bg-pink-100 hover:text-pink-600 transition-all duration-200"
          >
            <span className="hidden sm:inline">Cerrar sesión</span>
            <span className="sm:hidden">Salir</span>
          </button>

          {/* Hamburger móvil */}
          <button
            onClick={() => setOpen(o => !o)}
            className="sm:hidden p-1.5 rounded-lg text-gray-400 hover:bg-pink-50 transition"
            aria-label="Menú"
          >
            {open ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Menú móvil desplegable */}
      {open && (
        <div className="sm:hidden border-t border-pink-100 bg-white px-4 py-3 flex flex-col gap-2 anim-in">
          {links.map(l => (
            <button
              key={l.path}
              onClick={() => { navigate(l.path); setOpen(false); }}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all
                ${location.pathname === l.path
                  ? "bg-pink-100 text-pink-500"
                  : "text-gray-500 hover:bg-pink-50 hover:text-pink-400"
                }`}
            >
              <span>{l.icon}</span> {l.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
