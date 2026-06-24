import logo from "../assets/logo.png";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import UserMenu from "./UserMenu";

function Navbar() {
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
    <nav className="flex justify-between items-center px-6 py-3 bg-purple-300 dark:bg-gray-900 shadow-sm">

      {/* Logo */}
      <div className="flex items-center gap-2">
        <img src={logo} className="w-10 h-10 rounded-full" />
        <span className="text-purple-900 dark:text-white font-bold text-xl">
          AlpaGO
        </span>
      </div>

      {/* Search */}
      <div className="flex items-center bg-white dark:bg-gray-700 rounded-full px-4 py-2 w-[280px] gap-2">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={handleSearch}
          placeholder="ค้นหา..."
          className="outline-none text-sm bg-transparent w-full dark:text-white"
        />
      </div>

      {/* Right */}
      <div className="flex items-center gap-3">
        <Link to="/create">
          <button className="bg-white dark:bg-gray-700 text-purple-700 dark:text-white px-5 py-2 rounded-full">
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