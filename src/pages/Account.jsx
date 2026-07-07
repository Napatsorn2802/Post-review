import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

function Account() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-100 p-4">

      {/* CARD TOP */}
      <div className="bg-white rounded-2xl shadow p-4 mb-4">

        <div className="flex items-center gap-3">
          {/* รูป */}
          {user.profileImage ? (
            <img
              src={user.profileImage}
              className="w-14 h-14 rounded-full object-cover"
            />
          ) : (
            <div className="w-14 h-14 bg-gray-300 rounded-full flex items-center justify-center">
              {user.username?.charAt(0)}
            </div>
          )}

          {/* ชื่อ */}
          <div>
            <h2 className="font-semibold">{user.username}</h2>
          </div>
        </div>

        <hr className="my-3" />

        {/* ปุ่มไป profile */}
        <button
          onClick={() => navigate("/profile")}
          className="w-full bg-gray-200 rounded-xl py-2 flex items-center justify-center gap-2"
        >
          👤 ดูโปรไฟล์ทั้งหมด
        </button>
      </div>

      {/* MENU */}
      <div className="bg-white rounded-2xl shadow divide-y">

        <div className="p-4 flex justify-between cursor-pointer">
          <span>⚙️ การตั้งค่าและความเป็นส่วนตัว</span>
          <span>›</span>
        </div>

        <div className="p-4 flex justify-between cursor-pointer">
          <span>❓ ความช่วยเหลือ</span>
          <span>›</span>
        </div>

        <div className="p-4 flex justify-between cursor-pointer">
          <span>⚠️ รายงานปัญหา</span>
          <span>›</span>
        </div>

        <div className="p-4 flex justify-between cursor-pointer">
          <span>🌙 โหมดการแสดงผล</span>
          <span>›</span>
        </div>

        {/* LOGOUT */}
        <div
          onClick={logout}
          className="p-4 flex justify-between text-red-500 cursor-pointer"
        >
          <span>🚪 ออกจากระบบ</span>
        </div>

      </div>
    </div>
  );
}

export default Account;