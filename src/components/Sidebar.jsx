function Sidebar() {
  const reviews = [
    {
      username: "User Name",
      rating: 4,
      image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=200",
      title: "สังขวน",
      detail: "เวลาปิด · ปิด · สถานที่ใกล้เคียง",
    },
    {
      username: "User Name",
      rating: 3,
      image: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=200",
      title: "สังขวน",
      detail: "เวลาปิด · ปิด · สถานที่ใกล้เคียง",
    },
    {
      username: "User Name",
      rating: 5,
      image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=200",
      title: "สังขวน",
      detail: "เวลาปิด · ปิด · สถานที่ใกล้เคียง",
    },
  ];

  return (
    <aside className="w-64 flex-shrink-0 flex flex-col gap-3">
      {/* Profile Card */}
      <div className="bg-purple-100 rounded-2xl p-4 flex flex-col items-center gap-2 shadow-sm">
        <div className="w-16 h-16 rounded-full bg-purple-300 flex items-center justify-center text-3xl shadow">
          🐱
        </div>
        <div className="bg-purple-500 text-white text-sm font-semibold px-4 py-1 rounded-full w-full text-center">
          Username
        </div>
        <p className="text-xs text-gray-500 text-center">A short description of yourself.</p>

        {/* Stats */}
        <div className="flex gap-2 mt-1 w-full">
          <div className="flex-1 bg-yellow-300 rounded-xl py-2 text-center">
            <p className="text-xs font-bold text-yellow-800">5</p>
            <p className="text-[10px] text-yellow-700">Reviews</p>
          </div>
          <div className="flex-1 bg-yellow-300 rounded-xl py-2 text-center">
            <p className="text-xs font-bold text-yellow-800">4.8</p>
            <p className="text-[10px] text-yellow-700">Avorate</p>
          </div>
        </div>
      </div>

      {/* Review List */}
      <div className="flex flex-col gap-2">
        {reviews.map((r, i) => (
          <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-purple-100 hover:shadow-md transition">
            {/* Header */}
            <div className="flex items-center gap-1.5 px-3 pt-2">
              <div className="w-5 h-5 rounded-full bg-purple-200 flex items-center justify-center text-[10px] text-purple-700 font-bold">U</div>
              <span className="text-[11px] text-gray-600 font-medium">{r.username}</span>
              <div className="flex ml-1">
                {[...Array(5)].map((_, j) => (
                  <svg key={j} className={`w-2.5 h-2.5 ${j < r.rating ? "text-yellow-400" : "text-gray-200"}`} fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
            </div>
            {/* Image */}
            <img src={r.image} alt={r.title} className="w-full h-24 object-cover mt-1" />
            {/* Detail */}
            <div className="px-3 py-2 bg-purple-50">
              <p className="text-[11px] font-semibold text-gray-700">{r.title}</p>
              <p className="text-[10px] text-gray-400">{r.detail}</p>
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
}

export default Sidebar;