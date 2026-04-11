import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import PostCard from "../components/PostCard";

const posts = [
  {
    image: "https://images.unsplash.com/photo-1591181520189-abcb0735c65d?w=400",
    title: "วัดอรุณ", category: "วัด", location: "กรุงเทพ · บางกอกน้อย",
    username: "TravelTH", rating: 5,
  },
  {
    image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400",
    title: "หาดสวย", category: "ทะเล", location: "ชลบุรี · บางแสน",
    username: "BeachLover", rating: 4,
  },
  {
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400",
    title: "รีสอร์ทหรู", category: "ที่พัก", location: "เชียงใหม่ · นิมมาน",
    username: "LuxStay", rating: 5,
  },
  {
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400",
    title: "ร้านอาหาร", category: "อาหาร", location: "กรุงเทพ · สีลม",
    username: "Foodie", rating: 4,
  },
  {
    image: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=400",
    title: "ภูเขางาม", category: "ธรรมชาติ", location: "เชียงราย · ดอยตุง",
    username: "NatureFan", rating: 4,
  },
  {
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400",
    title: "อาหารไทย", category: "อาหาร", location: "กรุงเทพ · ยาวราช",
    username: "ChefThai", rating: 3,
  },
  {
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=400",
    title: "วัดในหมอก", category: "วัด", location: "เชียงใหม่ · ดอยสุเทพ",
    username: "MorningTrip", rating: 5,
  },
  {
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400",
    title: "ยอดดอย", category: "ธรรมชาติ", location: "น่าน · ภูชี้ฟ้า",
    username: "HikeClub", rating: 4,
  },
];

function Home() {
  return (
    <div className="min-h-screen bg-purple-100">
      <Navbar />

      <div className="flex gap-4 p-4 max-w-screen-xl mx-auto">

        {/* Main Feed — ซ้าย */}
        <div className="flex-1 flex flex-col gap-4">

          {/* Hero Banner */}
          <div className="relative rounded-2xl overflow-hidden shadow-md" style={{ height: "320px" }}>
            <img
              src="https://images.unsplash.com/photo-1508009603885-50cf7c579365?w=1200"
              alt="hero"
              className="w-full h-full object-cover object-center"
            />
            <button className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/70 hover:bg-white rounded-full w-9 h-9 flex items-center justify-center text-gray-700 shadow text-xl font-bold">
              ‹
            </button>
            <button className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/70 hover:bg-white rounded-full w-9 h-9 flex items-center justify-center text-gray-700 shadow text-xl font-bold">
              ›
            </button>
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
              {[0, 1, 2].map((i) => (
                <div key={i} className={`w-2.5 h-2.5 rounded-full transition-all ${i === 0 ? "bg-white" : "bg-white/40"}`} />
              ))}
            </div>
          </div>

          {/* Province Filter */}
          <div>
            <select className="bg-white border border-purple-200 text-purple-700 text-sm px-4 py-2 rounded-xl shadow-sm outline-none cursor-pointer">
              <option>Province</option>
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
          </div>

          {/* Section Title */}
          <h2 className="text-purple-600 font-bold text-sm">Recommended for you</h2>

          {/* Cards Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {posts.map((post, i) => (
              <PostCard key={i} {...post} />
            ))}
          </div>
        </div>

        {/* Sidebar Profile — ขวา */}
        <Sidebar />

      </div>
    </div>
  );
}

export default Home;