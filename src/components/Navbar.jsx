import logo from "../assets/logo.png";
import { Link, useNavigate } from "react-router-dom";
import { useState, useContext } from "react";
import UserMenu from "./UserMenu";
import { AuthContext } from "../context/AuthContext";

function Navbar() {
  const { user } = useContext(AuthContext);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    if (e.key === "Enter") {
      const keyword = search.trim();
      if (!keyword) return;
      navigate(`/?search=${encodeURIComponent(keyword)}`);
    }
  };

  return (
    <nav
      className="flex justify-between items-center px-6 py-3 shadow-sm dark:shadow-none"
      style={{ background: "linear-gradient(90deg, #C9C7EA 0%, #B79FC4 100%)" }}
    >

      {/* Logo */}
      <div className="flex items-center gap-2">
        <img src={logo} className="w-10 h-10 rounded-full" />
        <span className="text-[#4A3153] dark:text-white font-bold text-xl">
          AlpaGO
        </span>
      </div>

      {/* Search */}
      <div className="flex-1 max-w-xl mx-6">
  <div className="flex items-center bg-white dark:bg-[#2A1F35] rounded-full px-5 py-3 gap-2 shadow-sm focus-within:ring-2 focus-within:ring-[#6B3F74]/40 transition-all">
    <input
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      onKeyDown={handleSearch}
      placeholder="ค้นหา..."
      className="outline-none bg-transparent w-full text-sm dark:text-white"
    />
  </div>
</div>

      {/* Right */}
      <div className="flex items-center gap-3">
        {user?.role === "admin" && (
          <Link to="/admin">
            <button className="bg-white dark:bg-[#2A1F35] text-[#6B3F74] dark:text-[#F5E1A4] px-4 py-2 rounded-full shadow-sm hover:shadow-md hover:bg-[#F5E1A4]/40 dark:hover:bg-[#3E2646] transition-all">
              Admin
            </button>
          </Link>
        )}

        <Link to="/create">
          <button className="bg-white dark:bg-[#2A1F35] text-[#6B3F74] dark:text-[#F5E1A4] px-5 py-2 rounded-full shadow-sm hover:shadow-md hover:bg-[#F5E1A4]/40 dark:hover:bg-[#3E2646] transition-all">
            Create
          </button>
        </Link>

        {/* 🔥 ใช้ dropdown */}
        <UserMenu />
      </div>

    </nav>
  );
}

export default Navbar;