import logo from "../assets/logo.png";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

function Navbar() {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    if (e.key === "Enter") {
      const keyword = search.trim(); // ✅ กันช่องว่าง

      if (!keyword) return; // ✅ ไม่ให้ค้นหาค่าว่าง

      navigate(`/?search=${encodeURIComponent(keyword)}`); // ✅ กันภาษาไทยพัง
    }
  };

  return (
    <nav className="flex justify-between items-center px-6 py-3 bg-purple-300 shadow-sm">

      {/* Logo */}
      <div className="flex items-center gap-2">
        <img
          src={logo}
          alt="logo"
          className="w-10 h-10 rounded-full object-cover shadow"
        />
        <span className="text-purple-900 font-bold text-xl tracking-wide">
          AlpaGO
        </span>
      </div>

      {/* Search */}
      <div className="flex items-center bg-white rounded-full px-4 py-2 shadow-inner w-[280px] gap-2">
        <svg className="w-4 h-4 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <circle cx="11" cy="11" r="8" />
          <path d="M21 21l-4.35-4.35" />
        </svg>

        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={handleSearch}
          placeholder="ค้นหา..."
          className="outline-none text-sm text-gray-600 w-full bg-transparent"
        />
      </div>

      {/* Right */}
      <div className="flex items-center gap-3">
        <Link to="/create">
          <button className="flex items-center gap-2 bg-white hover:bg-purple-50 text-purple-700 font-medium text-sm px-5 py-2 rounded-full border border-purple-300 shadow-sm transition">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 3.487a2.25 2.25 0 113.182 3.182L7.5 19.213l-4 1 1-4 12.362-12.726z" />
            </svg>
            Create
          </button>
        </Link>

        {/*  ส่วนผู้ใช้ */}
        <div 
        onClick={() => navigate("/profile")} 
        className="w-10 h-10 rounded-full bg-purple-400 flex items-center justify-center shadow cursor-pointer hover:bg-purple-500 transition">
          <svg viewBox="0 0 36 36" className="w-6 h-6" fill="white">
            <rect x="8" y="4" width="20" height="14" rx="7" fill="white"/>
            <circle cx="13" cy="13" r="2" fill="#a855f7"/>
            <circle cx="23" cy="13" r="2" fill="#a855f7"/>
            <path d="M13 20 Q18 25 23 20" stroke="#a855f7" strokeWidth="2" fill="none" strokeLinecap="round"/>
            <rect x="6" y="3" width="3" height="6" rx="1.5" fill="white"/>
            <rect x="27" y="3" width="3" height="6" rx="1.5" fill="white"/>
          </svg>
        </div>
      </div>

    </nav>
  );
}

export default Navbar;