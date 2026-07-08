import { useNavigate, useParams } from "react-router-dom";
import { useContext, useState } from "react";
import { PostContext } from "../context/PostContext";
import { AuthContext } from "../context/AuthContext";

function PostDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { posts, toggleLike } = useContext(PostContext);
  const { user } = useContext(AuthContext);

  const post = posts.find((p) => p.post_id === Number(id) || p.id === Number(id));

  const [current, setCurrent] = useState(0);

  const handleLike = () => {
    if (!user?.username) {
      window.alert("กรุณาเข้าสู่ระบบก่อนกดถูกใจ");
      navigate("/login");
      return;
    }

    toggleLike(post.post_id || post.id, user.username);
  };

  // 🟢 แก้ไข: เพิ่มการรองรับสีข้อความในโหมดมืดหากไม่พบโพสต์
  if (!post) return <p className="text-center mt-10 text-gray-800 dark:text-gray-200">ไม่พบโพสต์</p>;

  const next = () => {
    setCurrent((prev) => (prev + 1) % post.images.length);
  };

  const prev = () => {
    setCurrent((prev) =>
      prev === 0 ? post.images.length - 1 : prev - 1
    );
  };

  return (
    // 🟢 แก้ไขด้านนอกสุด: ปรับจาก bg-purple-100 เป็นการสลับ bg-purple-100 (โหมดปกติ) และ dark:bg-gray-900 (โหมดมืด)
    <div className="min-h-screen bg-purple-100 dark:bg-gray-900 flex justify-center p-6 text-gray-800 dark:text-gray-200 transition-colors">
      
      {/* 🟢 แก้ไขตัวกล่องคอนเทนต์: เพิ่ม dark:bg-gray-800 และ dark:shadow-none ให้เข้ากับโหมดมืด */}
      <div className="bg-white dark:bg-gray-800 w-full max-w-3xl rounded-2xl shadow-lg dark:shadow-none overflow-hidden border border-transparent dark:border-gray-700">

        {/* IMAGE SLIDER */}
        <div className="relative">
          <img
            src={post.images[current]}
            className="w-full h-[400px] object-cover"
          />

          <button
            onClick={prev}
            className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/80 dark:bg-black/60 dark:text-white px-3 py-1 rounded-full"
          >
            ‹
          </button>

          <button
            onClick={next}
            className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/80 dark:bg-black/60 dark:text-white px-3 py-1 rounded-full"
          >
            ›
          </button>

          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
            {post.images.map((_, i) => (
              <div
                key={i}
                className={`w-2.5 h-2.5 rounded-full ${
                  i === current ? "bg-white" : "bg-white/40"
                }`}
              />
            ))}
          </div>
        </div>

        {/* THUMBNAIL */}
        <div className="flex gap-2 p-3 overflow-x-auto">
          {post.images.map((img, i) => (
            <img
              key={i}
              src={img}
              onClick={() => setCurrent(i)}
              className={`h-16 w-20 object-cover rounded-lg cursor-pointer border ${
                i === current ? "border-purple-500" : "border-transparent"
              }`}
            />
          ))}
        </div>

        {/* CONTENT */}
        <div className="p-5">
          {/* 🟢 เพิ่ม text-purple-700 dark:text-purple-400 เพื่อให้ชื่อสถานที่อ่านง่ายขึ้นในโหมดมืด */}
          <h2 className="text-4xl font-bold text-purple-700 dark:text-purple-400">
            {post.location}
          </h2>

          <p className="text-sm text-gray-500 dark:text-gray-400">{post.category}</p>

          {/* ⭐ rating */}
          <div className="flex mt-2">
            {[...Array(5)].map((_, i) => (
              <span key={i} className="text-yellow-400">
                {i < post.rating ? "★" : "☆"}
              </span>
            ))}
          </div>

          {/* ❤️ LIKE */}
          <div className="flex items-center gap-3 mt-3">
            <button onClick={handleLike}>
              {post.likedBy?.includes(user?.username) ? "❤️" : "🤍"}
            </button>

            <span className="text-sm text-gray-500 dark:text-gray-400">
              {post.likedBy?.length || 0} คนถูกใจ
            </span>
          </div>

          {/* TEXT */}
          {/* 🟢 เพิ่ม text-gray-700 dark:text-gray-300 ให้สีข้อความเนื้อหาปรับตามโหมดอัตโนมัติ */}
          <p className="mt-4 text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-line">
            {post.title}
          </p>
        </div>

      </div>
    </div>
  );
}

export default PostDetail;