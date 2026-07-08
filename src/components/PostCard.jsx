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

  const isLiked = likedBy?.includes(user?.username);

  const handleLike = (e) => {
    e.stopPropagation();

    if (!user?.username) {
      window.alert("กรุณาเข้าสู่ระบบก่อนกดถูกใจ");
      navigate("/login");
      return;
    }

    toggleLike(id, user.username);
  };

  return (
    <div
      onClick={() => navigate(`/post/${id}`)}
      className="bg-[#F0EDFA] dark:bg-[#2A1F35] rounded-2xl border border-[#C9C7EA] dark:border-[#3E2646] overflow-hidden cursor-pointer hover:scale-[1.02] transition"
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
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center text-white"
            style={{ background: "linear-gradient(135deg, #6B3F74 0%, #8E8CC9 100%)" }}
          >
            {username.charAt(0)}
          </div>
        )}

        <span className="text-base font-semibold text-[#6B3F74] dark:text-[#C9C7EA]">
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
          <div className="absolute top-2 right-2 bg-[#241A30]/70 text-white text-sm px-2 py-1 rounded-lg">
            +{moreCount}
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="m-3 p-4 bg-[#C9C7EA] dark:bg-[#3E2646]/60 rounded-xl">
        {/* ดาว */}
        <div className="flex gap-1 mb-2">
          {[...Array(5)].map((_, i) => (
            <span
              key={i}
              className="text-[#E8C876] text-lg"
            >
              {i < rating ? "★" : "☆"}
            </span>
          ))}
        </div>

        {/* ชื่อสถานที่ */}
        <h3 className="text-xl font-bold text-[#3E2646] dark:text-white mb-2 line-clamp-1">
          {location}
        </h3>

        {/* รีวิว */}
        <p className="text-base text-[#4A3153] dark:text-gray-200 line-clamp-3">
          {title}
        </p>

        {/* ถูกใจ */}
        <div className="flex items-center justify-between mt-4">
          <button
            onClick={handleLike}
            className="text-2xl hover:scale-110 transition"
          >
            {isLiked ? "❤️" : "🤍"}
          </button>

          <span className="text-sm text-[#4A3153]/80 dark:text-gray-300">
            {likedBy?.length || 0} ถูกใจ
          </span>
        </div>
      </div>
    </div>
  );
}

export default PostCard;