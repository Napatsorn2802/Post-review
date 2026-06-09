import { useNavigate } from "react-router-dom";

function PostCard({
  images = [],
  title = "",
  location = "",
  username = "User",
  rating = 4,
  id
}) {
  const navigate = useNavigate();

  const firstImage = images[0];
  const moreCount = images.length - 1;

  return (
    <div
      onClick={() => navigate(`/post/${id}`)}
      className="bg-[#E8E4F8] rounded-2xl border border-[#C4BBEE] overflow-hidden cursor-pointer hover:scale-[1.02] transition"
    >
      {/* Header */}
      <div className="flex items-center gap-2 px-3 pt-3 pb-1">
        <div className="w-6 h-6 rounded-full bg-purple-400 flex items-center justify-center text-white text-xs">
          {username?.charAt(0)}
        </div>

        <span className="text-xs font-medium text-[#3D2F8A]">
          {username}
        </span>
      </div>

      {/* Image */}
      <div className="mx-2 rounded-xl overflow-hidden relative">
        <img
          src={firstImage}
          className="w-full h-40 object-cover"
        />

        {moreCount > 0 && (
          <div className="absolute top-2 right-2 bg-black/60 text-white text-xs px-2 rounded">
            +{moreCount}
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="m-2 p-3 bg-[#C4BBEE] rounded-xl">
        {/* 🔥 ตัด 3 บรรทัด */}
        <p className="text-xs font-medium text-[#2A1F6B] line-clamp-3">
          {title}
        </p>

        <p className="text-[10px] text-[#4A3A9A] mt-1">
          {location}
        </p>
      </div>
    </div>
  );
}

export default PostCard;