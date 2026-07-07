import { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  // ดึงค่าเริ่มต้นจาก localStorage ทันทีที่เปิดหน้าเว็บ
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    const savedToken = localStorage.getItem("token");

    if (savedUser && savedToken) {
      setUser(JSON.parse(savedUser));
    } else {
      setUser(null);
    }
    setLoading(false);
  }, []);

  // ✅ ฟังก์ชัน Login: อัปเดต State และเซฟลงเครื่องอัตโนมัติ
  const login = (userData, token) => {
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
    localStorage.setItem("token", token);
  };

  // ✅ ฟังก์ชัน Logout: ล้างค่าทั้งหมด และเตะกลับหน้า Login
  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    window.location.href = "/login"; 
  };

  const updateName = (newUsername) => {
    setUser((prev) => {
      const updated = { ...prev, username: newUsername };
      localStorage.setItem("user", JSON.stringify(updated));
      return updated;
    });
  };

  const updateImage = (file) => {
    const imageUrl = URL.createObjectURL(file);
    setUser((prev) => {
      const updated = { ...prev, profileImage: imageUrl };
      localStorage.setItem("user", JSON.stringify(updated));
      return updated;
    });
  };

  return (
    <AuthContext.Provider
      value={{ user, login, logout, updateName, updateImage }}
    >
      {!loading && children}
    </AuthContext.Provider>
  );
}