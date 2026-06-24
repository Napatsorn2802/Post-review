import { useState, useContext, useEffect } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

function UserMenu() {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);

  // ✅ โหลดค่าเดิม
  useEffect(() => {
    const saved = localStorage.getItem("dark");
    if (saved === "true") {
      document.documentElement.classList.add("dark");
      setDark(true);
    }
  }, []);

  // ✅ toggle dark mode
  const toggleDark = () => {
    const newMode = !dark;
    setDark(newMode);

    if (newMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("dark", "true");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("dark", "false");
    }
  };

  return (
    <div className="relative">

      {/* ปุ่ม */}
      <div
        onClick={() => setOpen(!open)}
        className="w-10 h-10 rounded-full bg-purple-400 flex items-center justify-center text-white cursor-pointer"
      >
        {user.name.charAt(0)}
      </div>

      {/* dropdown */}
      {open && (
        <div className="absolute right-0 mt-3 w-72 bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-4 z-50">

          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-purple-300 rounded-full flex items-center justify-center text-white">
              {user.name.charAt(0)}
            </div>
            <p className="font-semibold dark:text-white">{user.name}</p>
          </div>

          <hr className="mb-3" />

          <button
            onClick={() => {
              navigate("/profile");
              setOpen(false);
            }}
            className="w-full text-left px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 dark:text-white"
          >
            👤 ดูโปรไฟล์ทั้งหมด
          </button>

          {/* ✅ ใช้งานจริง */}
          <button
            onClick={toggleDark}
            className="w-full text-left px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 dark:text-white"
          >
            🌙 โหมดขาวดำ
          </button>

          <button className="w-full text-left px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-red-500">
            🚪 ออกจากระบบ
          </button>

        </div>
      )}
    </div>
  );
}

export default UserMenu;