import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { PostProvider } from "./context/PostContext";
import { AuthProvider } from "./context/AuthContext"; // ✅ เพิ่ม

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider> {/* ✅ ครอบให้ครบ */}
      <PostProvider>
        <App />
      </PostProvider>
    </AuthProvider>
  </StrictMode>
);