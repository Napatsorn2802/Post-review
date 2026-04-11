import logo from "../assets/logo.png";
import { Link } from "react-router-dom"; // 👈 เพิ่มอันนี้

function Navbar() {
  return (
    <nav className="flex justify-between items-center px-6 py-3 bg-purple-200 shadow-sm">
      
      {/* Logo */}
      <div className="flex items-center gap-2">
        <img
          src={logo}
          alt="logo"
          className="w-10 h-10 rounded-full object-cover shadow"
        />
        <span className="text-purple-800 font-bold text-xl tracking-wide">
          AlpaGO
        </span>
      </div>

      {/* Search */}
      <div className="flex items-center bg-white rounded-full px-4 py-2 shadow-inner w-[280px] gap-2">
        <input
          placeholder="ค้นหา..."
          className="outline-none text-sm text-gray-600 w-full bg-transparent"
        />
      </div>

      {/* Create Button */}
      <div className="flex items-center gap-3">
        <Link to="/create">
          <button className="bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded-full">
            Create
          </button>
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;