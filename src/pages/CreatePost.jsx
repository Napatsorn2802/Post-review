import { useState, useContext } from "react";
import { PostContext } from "../context/PostContext";
import { useNavigate } from "react-router-dom";

function CreatePost() {
  const { addPost } = useContext(PostContext);
  const navigate = useNavigate();

  const [image, setImage] = useState(null);
  const [text, setText] = useState("");
  const [category, setCategory] = useState("");

  const generateAIRating = (text) => {
    if (text.length > 100) return 5;
    if (text.length > 50) return 4;
    if (text.length > 20) return 3;
    return 2;
  };

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => { setImage(reader.result); };
    reader.readAsDataURL(file);
  };

  const handleSubmit = () => {
    if (!image || !text || !category) {
      alert("กรุณากรอกให้ครบทุกช่อง!");
      return;
    }
    const newPost = {
      image,
      title: text,
      category,
      location: category,
      username: "User",
      rating: generateAIRating(text),
    };
    addPost(newPost);
    alert("โพสต์สำเร็จ!");
    navigate("/");
  };

  // ── progress indicator ──────────────────────────────────────
  const steps = [!!image, !!text, !!category];
  const done = steps.filter(Boolean).length;

  return (
    <div className="min-h-screen bg-[#EDE8FB] flex items-center justify-center p-6">
      <div className="bg-white rounded-3xl border border-[#C4BBEE] w-full max-w-lg overflow-hidden">

        {/* ── top banner ── */}
        <div className="bg-[#9B8FD4] px-8 py-6 flex flex-col gap-1">
          <h2 className="text-white text-xl font-semibold">สร้างโพสต์ใหม่</h2>
          <p className="text-[#DDD9F8] text-xs">แชร์ประสบการณ์ท่องเที่ยวของคุณ</p>

          {/* progress bar */}
          <div className="mt-3 flex gap-2">
            {steps.map((s, i) => (
              <div
                key={i}
                className="h-1.5 flex-1 rounded-full transition-all duration-500"
                style={{ background: s ? "#fff" : "rgba(255,255,255,0.3)" }}
              />
            ))}
          </div>
          <p className="text-[#DDD9F8] text-xs mt-1">{done}/3 ขั้นตอน</p>
        </div>

        {/* ── body ── */}
        <div className="p-8 flex flex-col gap-5">

          {/* image preview / upload zone */}
          {image ? (
            <div className="relative rounded-2xl overflow-hidden border border-[#C4BBEE]">
              <img src={image} alt="preview" className="w-full h-52 object-cover" />
              <label className="absolute bottom-2 right-2 bg-white/80 backdrop-blur-sm text-[#4A3A9A] text-xs px-3 py-1 rounded-full cursor-pointer border border-[#C4BBEE] hover:bg-white transition">
                เปลี่ยนรูป
                <input type="file" onChange={handleImage} className="hidden" />
              </label>
            </div>
          ) : (
            <label className="flex flex-col items-center justify-center gap-3 border-2 border-dashed border-[#C4BBEE] rounded-2xl p-8 cursor-pointer hover:bg-[#F5F2FD] transition group">
              <div className="w-12 h-12 rounded-full bg-[#EDE8FB] flex items-center justify-center text-xl group-hover:scale-110 transition">
                📷
              </div>
              <div className="text-center">
                <p className="text-[#4A3A9A] text-sm font-medium">อัปโหลดรูปภาพ</p>
                <p className="text-[#9B8FD4] text-xs mt-0.5">PNG, JPG ขนาดไม่เกิน 10MB</p>
              </div>
              <input type="file" onChange={handleImage} className="hidden" />
            </label>
          )}

          {/* textarea with char counter */}
          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-[#4A3A9A]">รีวิวของคุณ</label>
            <div className="relative">
              <textarea
                placeholder="เขียนรีวิว..."
                value={text}
                onChange={(e) => setText(e.target.value)}
                className="w-full border border-[#C4BBEE] rounded-2xl px-4 py-3 text-sm text-[#2A1F6B] placeholder-[#C4BBEE] bg-[#F8F6FE] resize-none h-32 focus:outline-none focus:ring-2 focus:ring-[#9B8FD4] transition"
              />
              <span className="absolute bottom-2 right-3 text-[10px] text-[#9B8FD4]">
                {text.length} ตัวอักษร
              </span>
            </div>
            {/* rating preview */}
            {text.length > 0 && (
              <p className="text-xs text-[#9B8FD4] flex items-center gap-1">
                AI จะให้คะแนน:
                <span className="text-yellow-400">{"⭐".repeat(generateAIRating(text))}</span>
              </p>
            )}
          </div>

          {/* select */}
          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-[#4A3A9A]">ประเภทสถานที่</label>
            <select
              onChange={(e) => setCategory(e.target.value)}
              className="border border-[#C4BBEE] rounded-2xl px-4 py-3 text-sm text-[#2A1F6B] bg-[#F8F6FE] focus:outline-none focus:ring-2 focus:ring-[#9B8FD4] transition"
            >
              <option value="">เลือกประเภท</option>
              <option>โรงแรมที่พัก</option>
              <option>ทะเล</option>
              <option>น้ำตก</option>
              <option>ภูเขา</option>
              <option>วัด</option>
              <option>คาเฟ่</option>
              <option>ร้านอาหาร</option>
              <option>สวนสนุก</option>
              <option>สวนน้ำ</option>
              <option>สวนสัตว์</option>
            </select>
          </div>

          {/* submit */}
          <button
            onClick={handleSubmit}
            className="bg-[#9B8FD4] hover:bg-[#7F77DD] active:scale-95 transition-all text-white font-semibold rounded-full py-3.5 text-sm mt-1 disabled:opacity-50"
            disabled={done < 3}
          >
            {done < 3 ? `กรอกอีก ${3 - done} ช่อง` : "โพสต์เลย 🚀"}
          </button>

        </div>
      </div>
    </div>
  );
}

export default CreatePost;