import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { PostProvider } from "./context/PostContext";
import { AuthProvider } from "./context/AuthContext";
import { GoogleOAuthProvider } from "@react-oauth/google"; // 👈 1. นำเข้า Provider

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* 👈 2. เอา GoogleOAuthProvider มาครอบชั้นนอกสุด แล้วใส่ Client ID ที่หามาได้ลงไป */}
    <GoogleOAuthProvider clientId="1020178007711-pu2rdsimhtccu29ajsdgdqvclj9dql1f.apps.googleusercontent.com">
      <AuthProvider>
        <PostProvider>
          <App />
        </PostProvider>
      </AuthProvider>
    </GoogleOAuthProvider>
  </StrictMode>
);