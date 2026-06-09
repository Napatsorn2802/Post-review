import { createContext, useState } from "react";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState({
    name: "User",
    profileImage: null
  });

  // ✅ เปลี่ยนชื่อ
  const updateName = (newName) => {
    setUser((prev) => ({ ...prev, name: newName }));
  };

  // ✅ เปลี่ยนรูป
  const updateImage = (file) => {
    const imageUrl = URL.createObjectURL(file);
    setUser((prev) => ({ ...prev, profileImage: imageUrl }));
  };

  return (
    <AuthContext.Provider
      value={{ user, updateName, updateImage }}
    >
      {children}
    </AuthContext.Provider>
  );
}