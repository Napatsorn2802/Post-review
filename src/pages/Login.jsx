import { useState, useContext, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser, loginWithGoogleApi } from "../api/authApi"; 
import { AuthContext } from "../context/AuthContext";
import { useGoogleLogin } from "@react-oauth/google"; 
import { Eye, EyeOff } from 'lucide-react';

// 🎨 Palette ที่ใช้: ม่วงเข้ม #6B3F74, ลาเวนเดอร์ #C9C7EA, เหลืองอ่อน #F5E1A4, เกือบดำ #241A30, ขาว #FFFFFF
// 🏞️ ธีมเดียวกับหน้า Register: ท้องฟ้ามินิมอล พร้อมภูเขาซ้อนชั้นและพระอาทิตย์ (คำนวณครั้งเดียวตอน mount ไม่กระทบ logic หลัก)
const generateBirds = (count) =>
  Array.from({ length: count }).map((_, i) => ({
    id: i,
    top: 12 + Math.random() * 18,
    left: 8 + Math.random() * 84,
    size: Math.random() * 6 + 6,
    delay: Math.random() * 4,
    duration: Math.random() * 2 + 5,
  }));

function Login() {
  const navigate = useNavigate();
  const { login } = useContext(AuthContext); // 💡 เรียกฟังก์ชันมาจาก Context

  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({
    username: "",
    password: "",
  });

  const heroBirds = useMemo(() => generateBirds(4), []);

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
      style={{ background: "linear-gradient(160deg, #F5E1A4 0%, #C9C7EA 48%, #6B3F74 100%)" }}
    >
      <style>{`
        @keyframes floatBird {
          0% { transform: translateX(0) translateY(0); }
          50% { transform: translateX(10px) translateY(-6px); }
          100% { transform: translateX(0) translateY(0); }
        }
        @keyframes driftCloud {
          0%, 100% { transform: translateX(0); }
          50% { transform: translateX(24px); }
        }
        @keyframes sunGlow {
          0%, 100% { opacity: 0.55; }
          50% { opacity: 0.85; }
        }
      `}</style>

      {/* พื้นหลังธรรมชาติรอบการ์ด: ท้องฟ้านุ่ม ๆ + เนินเขาไกล ๆ แบบมินิมอล (เหมือนหน้า Register) */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute -top-24 -right-16 w-[26rem] h-[26rem] rounded-full blur-3xl opacity-40"
          style={{ background: "radial-gradient(circle, #F5E1A4 0%, transparent 70%)", animation: "driftCloud 18s ease-in-out infinite" }}
        />
        <div
          className="absolute bottom-0 -left-16 w-[22rem] h-[22rem] rounded-full blur-3xl opacity-30"
          style={{ background: "radial-gradient(circle, #C9C7EA 0%, transparent 70%)", animation: "driftCloud 20s ease-in-out infinite" }}
        />
        <svg className="absolute bottom-0 left-0 w-full h-40 opacity-70" viewBox="0 0 500 160" preserveAspectRatio="none">
          <path d="M0,90 L90,40 L160,95 L230,25 L310,100 L380,55 L500,100 L500,160 L0,160 Z" fill="#6B3F74" opacity="0.35" />
          <path d="M0,120 L120,80 L210,130 L300,70 L400,125 L500,90 L500,160 L0,160 Z" fill="#4A3153" opacity="0.5" />
        </svg>
      </div>

      {/* CARD */}
      <div className="relative z-10 w-full max-w-[420px] rounded-3xl overflow-hidden shadow-2xl shadow-[#2A1F35]/50">

        {/* HERO / MINIMAL NATURE TOP (เหมือนหน้า Register) */}
        <div
          className="relative h-56 overflow-hidden"
          style={{ background: "linear-gradient(180deg, #C9C7EA 0%, #B79FC4 45%, #8A6B95 100%)" }}
        >
          {/* พระอาทิตย์เรืองแสงนุ่ม ๆ มุมขวาบน */}
          <div
            className="absolute -top-8 right-8 w-28 h-28 rounded-full"
            style={{
              background: "radial-gradient(circle at 40% 35%, #FBF3D9 0%, #F5E1A4 60%, #E8C876 100%)",
              boxShadow: "0 0 50px 14px rgba(245,225,164,0.45)",
              animation: "sunGlow 6s ease-in-out infinite",
            }}
          />

          {/* นกบินเล็ก ๆ แบบมินิมอล */}
          {heroBirds.map((b) => (
            <svg
              key={b.id}
              className="absolute"
              style={{
                top: `${b.top}%`,
                left: `${b.left}%`,
                width: `${b.size * 2}px`,
                height: `${b.size}px`,
                animation: `floatBird ${b.duration}s ease-in-out ${b.delay}s infinite`,
              }}
              viewBox="0 0 24 12"
              fill="none"
            >
              <path d="M1 6 Q6 0 12 6 Q18 0 23 6" stroke="#2B2438" strokeWidth="1.4" strokeLinecap="round" opacity="0.55" />
            </svg>
          ))}

          {/* เนินเขาซ้อนชั้น โทนม่วง/ลาเวนเดอร์ มินิมอล (เหมือนหน้า Register) */}
          <svg className="absolute bottom-0 left-0 w-full h-28" viewBox="0 0 500 120" preserveAspectRatio="none">
            <path d="M0,55 L110,15 L200,60 L280,10 L360,58 L440,25 L500,50 L500,120 L0,120 Z" fill="#C9C7EA" opacity="0.55" />
            <path d="M0,75 L120,45 L220,85 L320,40 L410,80 L500,55 L500,120 L0,120 Z" fill="#8A6B95" opacity="0.7" />
            <path d="M0,95 L140,75 L240,100 L340,72 L430,98 L500,85 L500,120 L0,120 Z" fill="#6B3F74" />
          </svg>

                  <div className="relative z-10 p-6 flex flex-col h-full justify-between">
           
          
            <div>
              <h1 className="text-2xl font-bold text-white leading-snug drop-shadow-sm">
                WELCOME TO<br />THE WEBSITE
              </h1>
              <p className="text-white/70 text-xs mt-2 max-w-[240px]">
                Sign in to continue and pick up right where you left off.
              </p>
            </div>
          </div>
        </div>

        {/* FORM BOTTOM */}
        <div className="bg-white px-8 pt-8 pb-9">
          <div className="flex items-center gap-1.5 mb-4 justify-center">
            <span className="w-5 h-1 rounded-full bg-[#F5E1A4]"></span>
            <span className="w-5 h-1 rounded-full bg-[#C9C7EA]"></span>
            <span className="w-5 h-1 rounded-full bg-[#6B3F74]"></span>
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
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="5" y="11" width="14" height="9" rx="2" />
                <path d="M8 11V7a4 4 0 018 0v4" />
              </svg>
            </span>
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={form.password}
                placeholder="Password"
                onChange={handleChange}
                className="w-full pl-11 pr-12 py-3 rounded-full bg-[#F4F3F8] outline-none focus:ring-2 focus:ring-[#C9C7EA]/50 transition-shadow"
                required
              />
              <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? (
                <Eye className="w-5 h-5" strokeWidth={1.8} />
              ) : (
                <EyeOff className="w-5 h-5" strokeWidth={1.8} />
              )}
            </button>
            </div>

            <button
              type="submit"
              className="w-full text-white py-3 rounded-full font-semibold tracking-wide shadow-md shadow-[#6B3F74]/25 transition-all hover:brightness-105"
              style={{ background: "linear-gradient(90deg, #6B3F74 0%, #8E8CC9 100%)" }}
            >
              LOGIN
            </button>
               <div className="text-right mt-4 w-full pr-1"> 
              <Link
                to="/register"
                className="text-sm text-gray-400 hover:text-[#F5E1A4] transition-colors font-medium"
        >
                Sign up for an account
              </Link>
            </div>

          </form>

          <div className="my-5 flex items-center gap-3 text-gray-300 text-xs">
            <span className="flex-1 h-px bg-gray-200"></span>
            or
            <span className="flex-1 h-px bg-gray-200"></span>
          </div>

          <button
            type="button"
            className="w-full border border-gray-200 rounded-full py-3 flex justify-center items-center gap-3 hover:bg-gray-50 hover:border-[#6B3F74]/30 transition-colors text-sm text-gray-600"
            onClick={() => handleGoogleLoginClick()} 
          >
            <img
              src="https://www.svgrepo.com/show/475656/google-color.svg"
              className="w-4"
              alt="Google Icon"
            />
             Register with Google
          </button>
        </div>
      </div>
    </div>
  );
}

export default Login;