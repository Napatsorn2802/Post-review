import { useState, useContext } from "react";
import { PostContext } from "../context/PostContext";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { createPost as createPostApi } from "../api/postApi";


function CreatePost() {
  const { addPost } = useContext(PostContext);
  const navigate = useNavigate();

  const { user } = useContext(AuthContext);
  const [images, setImages] = useState([]);
  const [text, setText] = useState("");
  const [category, setCategory] = useState("");
  const [placeName, setPlaceName] = useState("");

  const MAX_IMAGE_SIZE = 5 * 1024 * 1024; // 5MB per image
  const MAX_IMAGE_COUNT = 5;

  const generateAIRating = (text) => {
    if (text.length > 100) return 5;
    if (text.length > 50) return 4;
    if (text.length > 20) return 3;
    return 2;
  };

  const handleImage = (e) => {
    const files = Array.from(e.target.files);

    if (images.length + files.length > MAX_IMAGE_COUNT) {
      alert(`อัปโหลดได้สูงสุด ${MAX_IMAGE_COUNT} รูปเท่านั้น`);
      return;
    }

    const invalidFiles = files.filter((file) => file.size > MAX_IMAGE_SIZE);
    if (invalidFiles.length > 0) {
      alert(`รูปแต่ละรูปต้องไม่เกิน ${MAX_IMAGE_SIZE / 1024 / 1024}MB`);
      return;
    }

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

  const removeImage = (index) => {
    setImages(images.filter((_, i) => i !== index));
  };

  const handleSubmit = async () => {
    if (!user) {
      alert("กรุณาเข้าสู่ระบบก่อนโพสต์");
      navigate("/login");
      return;
    }

    if (images.length === 0 || !text || !category || !placeName) {
      alert("กรุณากรอกให้ครบทุกช่อง!");
      return;
    }

    const postData = {
      title: text,
      category,
      location: placeName,
      images,
      rating: generateAIRating(text),
      profileImage: user?.profileImage || null,
    };

    try {
      const token = localStorage.getItem("token");
      if (!token) {
        alert("กรุณาเข้าสู่ระบบก่อนโพสต์");
        navigate("/login");
        return;
      }

      // Call backend API to create post
      const response = await createPostApi(postData, token);

      if (response.success) {
        addPost({
          ...response.post,
          id: response.post.post_id,
          images: JSON.parse(response.post.images || "[]"),
          likedBy: JSON.parse(response.post.liked_by || "[]"),
        });
        alert("โพสต์สำเร็จ!");
        navigate("/");
      } else {
        alert(response.message || "เกิดข้อผิดพลาดในการโพสต์");
      }
    } catch (err) {
      console.error(err);
      alert(err.message || "เชื่อมต่อ Server ไม่ได้");
    }
  };

  const steps = [images.length > 0, !!text, !!category, !!placeName];
  const done = steps.filter(Boolean).length;

  return (
    <div className="min-h-screen bg-[#F4F3F8] dark:bg-[#241A30] flex items-center justify-center p-6 transition">

      <div className="bg-white dark:bg-[#2A1F35] rounded-3xl border border-[#C9C7EA] dark:border-[#3E2646] w-full max-w-lg overflow-hidden">

        {/* Header */}
        <div
          className="px-8 py-6 flex flex-col gap-1"
          style={{ background: "linear-gradient(90deg, #6B3F74 0%, #8E8CC9 100%)" }}
        >
          <h2 className="text-white text-xl font-semibold">สร้างโพสต์ใหม่</h2>
          <p className="text-[#EDE8FA] text-xs">แชร์ประสบการณ์ท่องเที่ยวของคุณ</p>

          <div className="mt-3 flex gap-2">
            {steps.map((s, i) => (
              <div
                key={i}
                className="h-1.5 flex-1 rounded-full"
                style={{ background: s ? "#F5E1A4" : "rgba(255,255,255,0.3)" }}
              />
            ))}
          </div>

          <p className="text-[#EDE8FA] text-xs mt-1">{done}/4 ขั้นตอน</p>
        </div>

        {/* Body */}
        <div className="p-8 flex flex-col gap-5">

          {/* Images */}
          {images.length > 0 ? (
            <div className="grid grid-cols-2 gap-3">
              {images.map((img, i) => (
                <div key={i} className="relative">
                  <img src={img} className="w-full h-32 object-cover rounded-xl" />

                  <button
                    onClick={() => removeImage(i)}
                    className="absolute top-1 right-1 bg-[#B3435C] text-white text-xs px-2 rounded"
                  >
                    x
                  </button>
                </div>
              ))}

              <label className="flex items-center justify-center border-2 border-dashed border-[#C9C7EA] dark:border-[#3E2646] rounded-xl cursor-pointer h-32 text-[#6B3F74] dark:text-[#C9C7EA]">
                ➕
                <input type="file" multiple onChange={handleImage} className="hidden" />
              </label>
            </div>
          ) : (
            <label className="flex flex-col items-center justify-center gap-3 border-2 border-dashed border-[#C9C7EA] dark:border-[#3E2646] rounded-2xl p-8 cursor-pointer">
              <div className="text-xl">📷</div>
              <p className="text-sm text-[#6B3F74] dark:text-gray-300">
                อัปโหลดรูปภาพหลายรูป
              </p>
              <input type="file" multiple onChange={handleImage} className="hidden" />
            </label>
          )}

          {/* TEXT */}
          <textarea
            placeholder="เขียนรีวิว..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="w-full border border-[#C9C7EA] dark:border-[#3E2646] rounded-2xl px-4 py-3 dark:bg-[#2A1F35] dark:text-white outline-none focus:ring-2 focus:ring-[#6B3F74]/30 transition-shadow"
          />

          <input
            type="text"
            placeholder="ชื่อสถานที่"
            value={placeName}
            onChange={(e) => setPlaceName(e.target.value)}
            className="w-full border border-[#C9C7EA] dark:border-[#3E2646] rounded-2xl px-4 py-3 dark:bg-[#2A1F35] dark:text-white outline-none focus:ring-2 focus:ring-[#6B3F74]/30 transition-shadow"
          />

          <select
            onChange={(e) => setCategory(e.target.value)}
            className="border border-[#C9C7EA] dark:border-[#3E2646] rounded-2xl px-4 py-3 dark:bg-[#2A1F35] dark:text-white outline-none focus:ring-2 focus:ring-[#6B3F74]/30 transition-shadow"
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

          <button
            onClick={handleSubmit}
            className="text-white py-3 rounded-full font-semibold tracking-wide shadow-md shadow-[#6B3F74]/25 transition-all hover:brightness-105 disabled:opacity-50 disabled:cursor-not-allowed"
            style={{ background: "linear-gradient(90deg, #6B3F74 0%, #8E8CC9 100%)" }}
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