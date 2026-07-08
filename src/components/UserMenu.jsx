import { useState, useContext, useEffect } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

function UserMenu() {
  const { user, logout } = useContext(AuthContext); // สมมติว่าใน AuthContext มีฟังก์ชัน logout นะครับ
  const navigate = useNavigate();

  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);

  // โหลดค่า Dark Mode
  useEffect(() => {
    const saved = localStorage.getItem("dark");
    if (saved === "true") {
      document.documentElement.classList.add("dark");
      setDark(true);
    }
  }, []);

  // Toggle Dark Mode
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

  const handleLogoutClick = () => {
    if (window.confirm("คุณต้องการออกจากระบบใช่หรือไม่?")) {
      if (logout) {
        logout();
      } else {
        localStorage.clear();
        window.location.href = "/login";
      }
    }
  };

  // ดึงอักษรตัวแรกของ username มาแสดงเป็น Avatar (กรณีไม่มีรูป)
  const getFirstLetter = () => {
    if (user && user.username) {
      return user.username.charAt(0).toUpperCase();
    }
    return "?";
  };

  return (
    <div className="relative">

      {/* ปุ่มโปรไฟล์ */}
      <div
        onClick={() => setOpen(!open)}
        className="cursor-pointer"
      >
        {user?.profileImage ? (
          <img
            src={user.profileImage}
            alt="Profile"
            className="w-10 h-10 rounded-full object-cover border-2 border-white shadow"
          />
        ) : (
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold"
            style={{ background: "linear-gradient(135deg, #6B3F74 0%, #8E8CC9 100%)" }}
          >
            {getFirstLetter()}
          </div>
        )}
      </div>

      {/* Dropdown */}
      {open && (
        <div className="absolute right-0 mt-3 w-72 bg-white dark:bg-[#2A1F35] rounded-2xl shadow-lg shadow-[#2A1F35]/20 p-4 z-50">

          {/* โปรไฟล์ */}
          <div className="flex items-center gap-3 mb-3">

            {user?.profileImage ? (
              <img
                src={user.profileImage}
                alt="Profile"
                className="w-12 h-12 rounded-full object-cover"
              />
            ) : (
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center text-white text-lg font-bold"
                style={{ background: "linear-gradient(135deg, #8A6B95 0%, #C9C7EA 100%)" }}
              >
                {getFirstLetter()}
              </div>
            )}

            <div>
              <p className="font-semibold text-[#2B2438] dark:text-white">
                {user?.username || "Guest User"}
              </p>

              <p className="text-xs text-gray-500 dark:text-gray-400">
                ยินดีต้อนรับ
              </p>
            </div>

          </div>

          <hr className="mb-3 border-[#C9C7EA]/50 dark:border-[#3E2646]" />

          <button
            onClick={() => {
              navigate("/profile");
              setOpen(false);
            }}
            className="w-full text-left px-3 py-2 rounded-lg text-[#2B2438] hover:bg-[#F5E1A4]/30 dark:hover:bg-[#3E2646] dark:text-white transition-colors"
          >
            👤 ดูโปรไฟล์ทั้งหมด
          </button>

          <button
            onClick={toggleDark}
            className="w-full text-left px-3 py-2 rounded-lg text-[#2B2438] hover:bg-[#F5E1A4]/30 dark:hover:bg-[#3E2646] dark:text-white transition-colors"
          >
            {dark ? "☀️ โหมดสว่าง" : "🌙 โหมดมืด"}
          </button>

          <button
            onClick={handleLogoutClick}
            className="w-full text-left px-3 py-2 rounded-lg hover:bg-[#F5E1A4]/30 dark:hover:bg-[#3E2646] text-[#B3435C] transition-colors"
          >
            🚪 ออกจากระบบ
          </button>

        </div>
      )}
    </div>
  );
}

export default UserMenu;