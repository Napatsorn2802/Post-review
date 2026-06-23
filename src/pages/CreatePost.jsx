import { useState, useContext } from "react";
import { PostContext } from "../context/PostContext";
import { useNavigate } from "react-router-dom";

function CreatePost() {
  const { addPost } = useContext(PostContext);
  const navigate = useNavigate();

  // ✅ เปลี่ยนเป็นหลายรูป
  const [images, setImages] = useState([]);
  const [text, setText] = useState("");
  const [category, setCategory] = useState("");
  const [placeName, setPlaceName] = useState("");

  const generateAIRating = (text) => {
    if (text.length > 100) return 5;
    if (text.length > 50) return 4;
    if (text.length > 20) return 3;
    return 2;
  };

  // ✅ โหลดหลายรูป
  const handleImage = (e) => {
    const files = Array.from(e.target.files);

    const readers = files.map((file) => {
      return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result);
        reader.readAsDataURL(file);
      });
    });

    Promise.all(readers).then((results) => {
      setImages((prev) => [...prev, ...results]);
    });
  };

  // ✅ ลบรูป
  const removeImage = (index) => {
    setImages(images.filter((_, i) => i !== index));
  };

  const handleSubmit = () => {
    if (images.length === 0 || !text || !category || !placeName) {
      alert("กรุณากรอกให้ครบทุกช่อง!");
      return;
    }

    const newPost = {
  id: Date.now(), // ✅ มี id จริง
  images,
  title: text,
  category,
  location: category,
  placeName,
  username: "User",
  rating: generateAIRating(text),
  likedBy: []
};

    addPost(newPost);
    alert("โพสต์สำเร็จ!");
    navigate("/");
  };

  // progress
  const steps = [images.length > 0, !!text, !!category, !!placeName];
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

          {/* ✅ Multi Image */}
          {images.length > 0 ? (
            <div className="grid grid-cols-2 gap-3">
              {images.map((img, i) => (
                <div key={i} className="relative">
                  <img
                    src={img}
                    className="w-full h-32 object-cover rounded-xl"
                  />

                  {/* ปุ่มลบ */}
                  <button
                    onClick={() => removeImage(i)}
                    className="absolute top-1 right-1 bg-red-500 text-white text-xs px-2 rounded"
                  >
                    x
                  </button>
                </div>
              ))}

              {/* เพิ่มรูป */}
              <label className="flex items-center justify-center border-2 border-dashed border-[#C4BBEE] rounded-xl cursor-pointer h-32">
                ➕
                <input type="file" multiple onChange={handleImage} className="hidden" />
              </label>
            </div>
          ) : (
            <label className="flex flex-col items-center justify-center gap-3 border-2 border-dashed border-[#C4BBEE] rounded-2xl p-8 cursor-pointer">
              <div className="text-xl">📷</div>
              <p className="text-sm text-[#4A3A9A]">อัปโหลดรูปภาพหลายรูป</p>
              <input type="file" multiple onChange={handleImage} className="hidden" />
            </label>
          )}

          {/* Review */}
          <textarea
            placeholder="เขียนรีวิว..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="w-full border rounded-2xl px-4 py-3"
          />

          {/* Place */}
          <input
            type="text"
            placeholder="ชื่อสถานที่ เช่น วัดอรุณ"
            value={placeName}
            onChange={(e) => setPlaceName(e.target.value)}
            className="w-full border rounded-2xl px-4 py-3"
          />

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
          </select>

          {/* Submit */}
          <button
            onClick={handleSubmit}
            className="bg-[#9B8FD4] text-white py-3 rounded-full"
            disabled={done < 4}
          >
            {done < 4 ? `กรอกอีก ${4 - done} ช่อง` : "โพสต์เลย"}
          </button>

        </div>
      </div>
    </div>
  );
}

export default CreatePost;