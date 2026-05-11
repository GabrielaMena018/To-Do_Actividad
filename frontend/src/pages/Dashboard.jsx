import Navbar from "../components/Navbar.jsx";
import { useAuth } from "../contexts/authContext.jsx";

const Dashboard = () => {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-[#fdf4ff]">
      <Navbar />

      {/* Contenido centrado */}
      <div className="flex flex-col items-center justify-center min-h-[calc(100vh-56px)] px-4 text-center anim-in">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-pink-400 mb-3 tracking-tight">
          Bienvenidos
        </h1>
        <p className="text-base sm:text-lg text-pink-300 font-medium">
          Disfruta del sistema
        </p>
      </div>
    </div>
  );
};

export default Dashboard;
