import { useState } from "react";

function PostCard({ image, title, category, location, username, rating = 4 }) {
  const defaultImage = "https://images.unsplash.com/photo-1507525428034-b723cf961d3e";

  // ❤️ state สำหรับ like
  const [liked, setLiked] = useState(false);

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md hover:scale-[1.02] transition-all duration-200 border border-purple-100">
      
      {/* User Info */}
      <div className="flex items-center gap-2 px-3 pt-3 pb-1">
        <div className="w-6 h-6 rounded-full bg-purple-200 flex items-center justify-center text-xs text-purple-700 font-bold">
          U
        </div>

        <span className="text-xs font-medium text-gray-600">
          {username || "User Name"}
        </span>

        {/* ⭐ Rating */}
        <div className="flex ml-1">
          {[...Array(5)].map((_, i) => (
            <svg
              key={i}
              className={`w-3 h-3 ${i < rating ? "text-yellow-400" : "text-gray-200"}`}
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ))}
        </div>

        {/* ❤️ Like */}
        <div className="ml-auto cursor-pointer" onClick={() => setLiked(!liked)}>
          <span className={`text-lg transition ${liked ? "text-red-500" : "text-gray-300"}`}>
            ❤️
          </span>
        </div>
      </div>

      {/* Image */}
      <div className="relative mx-2 rounded-xl overflow-hidden">
        <img
          src={image || defaultImage}
          alt={title}
          className="w-full h-40 object-cover"
        />
      </div>

      {/* Details */}
      <div className="px-3 py-2 bg-purple-50 mx-2 mb-2 mt-1 rounded-xl">
        <p className="text-xs font-semibold text-gray-700 leading-tight">
          {title || "ชื่อสถานที่"}
        </p>

        {/* ❌ ซ่อน category */}
        <p className="text-xs text-gray-400 mt-0.5">
          {location || "จังหวัด · สถานที่ใกล้เคียง"}
        </p>
      </div>
    </div>
  );
}

export default PostCard;