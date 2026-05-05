import { useState, useContext } from "react";
import { PostContext } from "../context/PostContext";
import { useNavigate } from "react-router-dom";

function CreatePost() {
  const { addPost } = useContext(PostContext);
  const navigate = useNavigate();

  const [image, setImage] = useState(null);
  const [text, setText] = useState("");
  const [category, setCategory] = useState("");
  const [placeName, setPlaceName] = useState(""); // ✅ เพิ่มตรงนี้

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
    reader.onloadend = () => {
      setImage(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = () => {
    // ✅ เพิ่ม placeName ในการเช็ค
    if (!image || !text || !category || !placeName) {
      alert("กรุณากรอกให้ครบทุกช่อง!");
      return;
    }

    const newPost = {
      image,
      title: text,
      category,
      location: category,
      placeName, // ✅ ส่งชื่อสถานที่ไปด้วย
      username: "User",
      rating: generateAIRating(text),
    };

    addPost(newPost);
    alert("โพสต์สำเร็จ!");
    navigate("/");
  };

  // progress
  const steps = [!!image, !!text, !!category, !!placeName];
  const done = steps.filter(Boolean).length;

  return (
    <div className="min-h-screen bg-[#EDE8FB] flex items-center justify-center p-6">
      <div className="bg-white rounded-3xl border border-[#C4BBEE] w-full max-w-lg overflow-hidden">

        {/* Header */}
        <div className="bg-[#9B8FD4] px-8 py-6 flex flex-col gap-1">
          <h2 className="text-white text-xl font-semibold">สร้างโพสต์ใหม่</h2>
          <p className="text-[#DDD9F8] text-xs">แชร์ประสบการณ์ท่องเที่ยวของคุณ</p>

          <div className="mt-3 flex gap-2">
            {steps.map((s, i) => (
              <div
                key={i}
                className="h-1.5 flex-1 rounded-full"
                style={{ background: s ? "#fff" : "rgba(255,255,255,0.3)" }}
              />
            ))}
          </div>
          <p className="text-[#DDD9F8] text-xs mt-1">{done}/4 ขั้นตอน</p>
        </div>

        {/* Body */}
        <div className="p-8 flex flex-col gap-5">

          {/* Image */}
          {image ? (
            <div className="relative rounded-2xl overflow-hidden border border-[#C4BBEE]">
              <img src={image} alt="preview" className="w-full h-52 object-cover" />
              <label className="absolute bottom-2 right-2 bg-white/80 text-[#4A3A9A] text-xs px-3 py-1 rounded-full cursor-pointer">
                เปลี่ยนรูป
                <input type="file" onChange={handleImage} className="hidden" />
              </label>
            </div>
          ) : (
            <label className="flex flex-col items-center justify-center gap-3 border-2 border-dashed border-[#C4BBEE] rounded-2xl p-8 cursor-pointer">
              <div className="text-xl">📷</div>
              <p className="text-sm text-[#4A3A9A]">อัปโหลดรูปภาพ</p>
              <input type="file" onChange={handleImage} className="hidden" />
            </label>
          )}

          {/* Review */}
          <div>
            <textarea
              placeholder="เขียนรีวิว..."
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="w-full border rounded-2xl px-4 py-3"
            />
          </div>

          {/* ⭐ ชื่อสถานที่ (สำคัญ!) */}
          <div>
            <input
              type="text"
              placeholder="ชื่อสถานที่ เช่น วัดอรุณ"
              value={placeName}
              onChange={(e) => setPlaceName(e.target.value)}
              className="w-full border rounded-2xl px-4 py-3"
            />
          </div>

          {/* Category */}
          <select
            onChange={(e) => setCategory(e.target.value)}
            className="border rounded-2xl px-4 py-3"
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

          {/* Submit */}
          <button
            onClick={handleSubmit}
            className="bg-[#9B8FD4] text-white py-3 rounded-full"
            disabled={done < 4}
          >
            {done < 4 ? `กรอกอีก ${4 - done} ช่อง` : "โพสต์เลย "}
          </button>

        </div>
      </div>
    </div>
  );
}

export default CreatePost;