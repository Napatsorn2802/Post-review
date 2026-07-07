import { useState, useContext, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser, loginWithGoogleApi } from "../api/authApi"; 
import { AuthContext } from "../context/AuthContext";
import { useGoogleLogin } from "@react-oauth/google"; 

// 🎨 Palette ที่ใช้: ม่วงเข้ม #6B3F74, ลาเวนเดอร์ #C9C7EA, เหลืองอ่อน #F5E1A4
// 🌌 สร้างชุดดาวแบบสุ่ม (คำนวณครั้งเดียวตอน mount ไม่กระทบ logic หลัก)
const generateStars = (count) =>
  Array.from({ length: count }).map((_, i) => ({
    id: i,
    top: Math.random() * 100,
    left: Math.random() * 100,
    size: Math.random() * 2 + 1,
    delay: Math.random() * 5,
    duration: Math.random() * 3 + 2,
    gold: Math.random() > 0.85,
  }));

function Login() {
  const navigate = useNavigate();
  const { login } = useContext(AuthContext); // 💡 เรียกฟังก์ชันมาจาก Context

  const [form, setForm] = useState({
    username: "",
    password: "",
  });

  const heroStars = useMemo(() => generateStars(35), []);
  const bgStars = useMemo(() => generateStars(60), []);

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    console.log("Send =>", form);

    if (!form.username || !form.password) {
      alert("กรุณากรอก Username และ Password");
      return;
    }

    try {
      const data = await loginUser(form);

      console.log("Response =>", data);

      if (data.success) {
        alert("เข้าสู่ระบบสำเร็จ");
        login(data.user, data.token);
        if (data.user?.role === "admin") {
          navigate("/admin");
        } else {
          navigate("/");
        }
      } else {
        alert(data.message);
      }
    } catch (err) {
      console.log(err);
      alert("เชื่อมต่อ Server ไม่ได้");
    }
  };

  const handleGoogleLoginClick = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      try {
        console.log("Google Auth Success:", tokenResponse);
        const data = await loginWithGoogleApi(tokenResponse.access_token);
        
        if (data.success) {
          login(data.user, data.token); // 💡 ใช้ฟังก์ชันเดียวกัน
          alert("เข้าสู่ระบบด้วย Google สำเร็จ");
          if (data.user?.role === "admin") {
            navigate("/admin");
          } else {
            navigate("/");
          }
        } else {
          alert(data.message);
        }
      } catch (err) {
        console.error(err);
        alert("เกิดข้อผิดพลาดในการล็อกอินด้วย Google");
      }
    },
    onError: () => {
      alert("การล็อกอินด้วย Google ถูกยกเลิกหรือเกิดข้อผิดพลาด");
    },
  });

  return (
    <div
      className="min-h-screen flex items-center justify-center relative overflow-hidden px-4 py-10"
      style={{ background: "linear-gradient(160deg, #241A30 0%, #6B3F74 55%, #2A1F35 100%)" }}
    >
      <style>{`
        @keyframes twinkle {
          0%, 100% { opacity: 0.15; transform: scale(0.7); }
          50% { opacity: 0.85; transform: scale(1.1); }
        }
        @keyframes driftA {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(40px, -50px) scale(1.08); }
        }
        @keyframes driftB {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(-50px, 40px) scale(1.1); }
        }
      `}</style>

      {/* พื้นหลังกาแล็กซีรอบการ์ด */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute -top-32 -left-20 w-[28rem] h-[28rem] rounded-full blur-3xl opacity-45"
          style={{ background: "radial-gradient(circle, #8A5D91 0%, transparent 70%)", animation: "driftA 14s ease-in-out infinite" }}
        />
        <div
          className="absolute bottom-0 -right-20 w-[24rem] h-[24rem] rounded-full blur-3xl opacity-30"
          style={{ background: "radial-gradient(circle, #C9C7EA 0%, transparent 70%)", animation: "driftB 16s ease-in-out infinite" }}
        />
        {bgStars.map((s) => (
          <div
            key={s.id}
            className="absolute rounded-full"
            style={{
              top: `${s.top}%`,
              left: `${s.left}%`,
              width: `${s.size}px`,
              height: `${s.size}px`,
              background: s.gold ? "#F5E1A4" : "#ffffff",
              animation: `twinkle ${s.duration}s ease-in-out ${s.delay}s infinite`,
            }}
          />
        ))}
      </div>

      {/* CARD */}
      <div className="relative z-10 w-full max-w-[420px] rounded-3xl overflow-hidden shadow-2xl shadow-[#2A1F35]/50">

        {/* HERO / GALAXY TOP */}
        <div
          className="relative h-56 overflow-hidden"
          style={{ background: "linear-gradient(180deg, #4A3153 0%, #6B3F74 45%, #8A6B95 100%)" }}
        >
          {/* ดวงจันทร์ใหญ่ พร้อมขอบลาเวนเดอร์เรือง */}
          <div
            className="absolute -top-10 -left-10 w-40 h-40 rounded-full"
            style={{ background: "radial-gradient(circle at 35% 35%, #FAF9FF 0%, #E4E2F7 55%, #C9C7EA 100%)", boxShadow: "0 0 36px 8px rgba(201,199,234,0.30)" }}
          />
          {/* ดาวเคราะห์เล็กสีเหลืองอ่อน */}
          <div
            className="absolute top-6 right-10 w-8 h-8 rounded-full"
            style={{ background: "radial-gradient(circle at 35% 35%, #FBF3D9 0%, #F5E1A4 80%)", boxShadow: "0 0 16px 3px rgba(245,225,164,0.35)" }}
          />

          {heroStars.map((s) => (
            <div
              key={s.id}
              className="absolute rounded-full"
              style={{
                top: `${s.top}%`,
                left: `${s.left}%`,
                width: `${s.size}px`,
                height: `${s.size}px`,
                background: s.gold ? "#F5E1A4" : "#ffffff",
                animation: `twinkle ${s.duration}s ease-in-out ${s.delay}s infinite`,
              }}
            />
          ))}

          {/* เนินทราย/เนินเขาซ้อนชั้น */}
          <svg className="absolute bottom-0 left-0 w-full h-28" viewBox="0 0 500 120" preserveAspectRatio="none">
            <path d="M0,60 C100,20 200,90 320,55 C400,32 460,60 500,45 L500,120 L0,120 Z" fill="#8A6B95" opacity="0.5" />
            <path d="M0,80 C120,50 220,100 340,70 C420,50 460,85 500,70 L500,120 L0,120 Z" fill="#6B4F74" opacity="0.65" />
            <path d="M0,100 C140,75 260,110 380,90 C440,80 470,100 500,92 L500,120 L0,120 Z" fill="#4A3153" />
          </svg>

          <div className="relative z-10 p-6 flex flex-col h-full justify-between">
            <div className="text-right">
              <Link
                to="/register"
                className="text-xs text-white/75 hover:text-[#F5E1A4] transition-colors"
              >
                Create Account
              </Link>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white leading-snug">
                WELCOME TO<br />THE WEBSITE
              </h1>
              <p className="text-white/55 text-xs mt-2 max-w-[240px]">
                Sign in to continue and pick up right where you left off.
              </p>
            </div>
          </div>
        </div>

        {/* FORM BOTTOM */}
        <div className="bg-white px-8 pt-8 pb-9">
          <div className="flex items-center gap-1.5 mb-4 justify-center">
            <span className="w-5 h-1 rounded-full bg-[#6B3F74]"></span>
            <span className="w-5 h-1 rounded-full bg-[#C9C7EA]"></span>
            <span className="w-5 h-1 rounded-full bg-[#F5E1A4]"></span>
          </div>

          <h2 className="text-center text-[#2B2438] font-bold tracking-widest text-sm mb-6">
            USER LOGIN
          </h2>

          <form onSubmit={handleLogin}>
            <div className="relative mb-4">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6B3F74]">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 12a4 4 0 100-8 4 4 0 000 8z" />
                  <path d="M4 20c0-4 4-6 8-6s8 2 8 6" />
                </svg>
              </span>
              <input
                type="text"
                name="username"
                value={form.username}
                onChange={handleChange}
                placeholder="Username"
                className="w-full pl-11 pr-4 py-3 rounded-full bg-[#F4F3F8] outline-none focus:ring-2 focus:ring-[#6B3F74]/25 transition-shadow"
                required
              />
            </div>

            <div className="relative mb-6">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8E8CC9]">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="5" y="11" width="14" height="9" rx="2" />
                  <path d="M8 11V7a4 4 0 018 0v4" />
                </svg>
              </span>
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Password"
                className="w-full pl-11 pr-4 py-3 rounded-full bg-[#F4F3F8] outline-none focus:ring-2 focus:ring-[#C9C7EA]/50 transition-shadow"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full text-white py-3 rounded-full font-semibold tracking-wide shadow-md shadow-[#6B3F74]/25 transition-all hover:brightness-105"
              style={{ background: "linear-gradient(90deg, #6B3F74 0%, #8E8CC9 100%)" }}
            >
              LOGIN
            </button>
          </form>

          <div className="my-5 flex items-center gap-3 text-gray-300 text-xs">
            <span className="flex-1 h-px bg-gray-200"></span>
            or
            <span className="flex-1 h-px bg-gray-200"></span>
          </div>

          <button
            type="button"
            className="w-full border border-gray-200 rounded-full py-3 flex justify-center items-center gap-3 hover:bg-gray-50 hover:border-[#F5E1A4] transition-colors text-sm text-gray-600"
            onClick={() => handleGoogleLoginClick()} 
          >
            <img
              src="https://www.svgrepo.com/show/475656/google-color.svg"
              className="w-4"
              alt="Google Icon"
            />
            Login with Google
          </button>
        </div>
      </div>
    </div>
  );
}

export default Login;