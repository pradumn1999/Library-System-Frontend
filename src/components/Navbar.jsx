import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token"); // token remove
    navigate("/login"); // redirect to login
  };

  return (
    <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center w-full">
      {/* Left side */}
      <div className="text-2xl font-bold text-blue-600">Library Admin</div>

      {/* Right side */}
      <div className="flex items-center space-x-4">
        <span className="text-gray-700 font-medium">Admin</span>
        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}
