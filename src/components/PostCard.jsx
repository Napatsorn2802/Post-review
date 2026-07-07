import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { PostContext } from "../context/PostContext";
import { AuthContext } from "../context/AuthContext";

function PostCard({
  images,
  title,
  location,
  username,
  profileImage,
  rating,
  id,
  likedBy
}) 
{
  const navigate = useNavigate();
  const { toggleLike } = useContext(PostContext);
  const { user } = useContext(AuthContext);

  const firstImage = images[0];
  const moreCount = images.length - 1;

  // 🛠️ จุดแก้ไขที่ 1: เปลี่ยนจาก user.name เป็น user?.username
  const isLiked = likedBy?.includes(user?.username);

  return (
    <div
      onClick={() => navigate(`/post/${id}`)}
      className="bg-[#E8E4F8] dark:bg-gray-800 rounded-2xl border border-[#C4BBEE] dark:border-gray-700 overflow-hidden cursor-pointer hover:scale-[1.02] transition"
    >
      {/* Header */}
      <div className="flex items-center gap-3 px-4 pt-4 pb-2">
        {profileImage ? (
          <img
            src={profileImage}
            className="w-8 h-8 rounded-full object-cover"
            alt=""
          />
        ) : (
          <div className="w-8 h-8 rounded-full bg-purple-400 flex items-center justify-center text-white">
            {username.charAt(0)}
          </div>
        )}

        <span className="text-base font-semibold text-[#3D2F8A] dark:text-purple-300">
          {username}
        </span>
      </div>

      {/* รูป */}
      <div className="mx-3 rounded-xl overflow-hidden relative">
        <img
          src={firstImage}
          className="w-full h-52 object-cover"
          alt=""
        />

        {moreCount > 0 && (
          <div className="absolute top-2 right-2 bg-black/60 text-white text-sm px-2 py-1 rounded-lg">
            +{moreCount}
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="m-3 p-4 bg-[#C4BBEE] dark:bg-gray-700/50 rounded-xl">
        {/* ดาว */}
        <div className="flex gap-1 mb-2">
          {[...Array(5)].map((_, i) => (
            <span
              key={i}
              className="text-yellow-400 text-lg"
            >
              {i < rating ? "★" : "☆"}
            </span>
          ))}
        </div>

        {/* ชื่อสถานที่ */}
        <h3 className="text-xl font-bold text-[#2A1F6B] dark:text-white mb-2 line-clamp-1">
          {location}
        </h3>

        {/* รีวิว */}
        <p className="text-base text-[#2A1F6B] dark:text-gray-200 line-clamp-3">
          {title}
        </p>

        {/* ถูกใจ */}
        <div className="flex items-center justify-between mt-4">
          <button
            onClick={(e) => {
              e.stopPropagation();
              if (!user) {
                alert("กรุณาเข้าสู่ระบบก่อนกดถูกใจ");
                return;
              }
              toggleLike(id, user.username);
            }}
            className="text-3xl hover:scale-110 transition"
          >
            {isLiked ? "❤️" : "🤍"}
          </button>

          <span className="text-sm text-gray-700 dark:text-gray-300">
            {likedBy?.length || 0} ถูกใจ
          </span>
        </div>
      </div>
    </div>
  );
}

export default PostCard;