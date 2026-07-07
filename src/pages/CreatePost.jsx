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
    <div className="min-h-screen bg-[#EDE8FB] dark:bg-gray-900 flex items-center justify-center p-6 transition">

      <div className="bg-white dark:bg-gray-800 rounded-3xl border border-[#C4BBEE] dark:border-gray-700 w-full max-w-lg overflow-hidden">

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

          {/* Images */}
          {images.length > 0 ? (
            <div className="grid grid-cols-2 gap-3">
              {images.map((img, i) => (
                <div key={i} className="relative">
                  <img src={img} className="w-full h-32 object-cover rounded-xl" />

                  <button
                    onClick={() => removeImage(i)}
                    className="absolute top-1 right-1 bg-red-500 text-white text-xs px-2 rounded"
                  >
                    x
                  </button>
                </div>
              ))}

              <label className="flex items-center justify-center border-2 border-dashed border-[#C4BBEE] rounded-xl cursor-pointer h-32">
                ➕
                <input type="file" multiple onChange={handleImage} className="hidden" />
              </label>
            </div>
          ) : (
            <label className="flex flex-col items-center justify-center gap-3 border-2 border-dashed border-[#C4BBEE] rounded-2xl p-8 cursor-pointer">
              <div className="text-xl">📷</div>
              <p className="text-sm text-[#4A3A9A] dark:text-gray-300">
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
            className="w-full border rounded-2xl px-4 py-3 dark:bg-gray-700 dark:text-white"
          />

          <input
            type="text"
            placeholder="ชื่อสถานที่"
            value={placeName}
            onChange={(e) => setPlaceName(e.target.value)}
            className="w-full border rounded-2xl px-4 py-3 dark:bg-gray-700 dark:text-white"
          />

          <select
            onChange={(e) => setCategory(e.target.value)}
            className="border rounded-2xl px-4 py-3 dark:bg-gray-700 dark:text-white"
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