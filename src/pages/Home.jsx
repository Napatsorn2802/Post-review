import { useState, useContext } from "react";
import { PostContext } from "../context/PostContext";
import { useSearchParams } from "react-router-dom";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import PostCard from "../components/PostCard";

const heroImages = [
  "https://images.unsplash.com/photo-1563492065599-3520f775eeed?w=1200",
  "https://images.unsplash.com/photo-1508009603885-50cf7c579365?w=1200",
  "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=1200",
];

const provinces = [
  "ทั้งหมด","โรงแรมที่พัก","ทะเล","น้ำตก","ภูเขา",
  "วัด","คาเฟ่","ร้านอาหาร","สวนสนุก","สวนน้ำ","สวนสัตว์",
];

function Home() {
  const { posts } = useContext(PostContext);

  const [slide, setSlide] = useState(0);
  const [province, setProvince] = useState("ทั้งหมด");

  const [searchParams] = useSearchParams(); // ✅ รับค่าจาก URL
  const search = searchParams.get("search") || ""; // ✅ คำค้น

  const prevSlide = () =>
    setSlide((s) => (s - 1 + heroImages.length) % heroImages.length);

  const nextSlide = () =>
    setSlide((s) => (s + 1) % heroImages.length);

  // ✅ filter จังหวัด + ค้นหา
  const filteredPosts = posts.filter((p) => {
    const matchProvince =
      province === "ทั้งหมด" || p.location?.includes(province);

    const matchSearch =
      p.title?.toLowerCase().includes(search.toLowerCase()) ||
      p.placeName?.toLowerCase().includes(search.toLowerCase()) ||
      p.category?.toLowerCase().includes(search.toLowerCase());

    return matchProvince && matchSearch;
  });

  return (
    <div className="min-h-screen bg-purple-100">
      <Navbar />

      <div className="flex gap-4 p-4 max-w-screen-xl mx-auto">

        {/* Main */}
        <div className="flex-1 flex flex-col gap-4">

          {/* Hero Banner */}
          <div className="relative rounded-2xl overflow-hidden shadow-md" style={{ height: "320px" }}>
            <img
              src={heroImages[slide]}
              alt="hero"
              className="w-full h-full object-cover object-center transition-all duration-500"
            />

            <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-black/20 to-transparent" />
            <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-black/20 to-transparent" />

            <button
              onClick={prevSlide}
              className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full w-9 h-9 flex items-center justify-center text-gray-700 shadow font-bold text-lg transition"
            >
              ‹
            </button>

            <button
              onClick={nextSlide}
              className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full w-9 h-9 flex items-center justify-center text-gray-700 shadow font-bold text-lg transition"
            >
              ›
            </button>

            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
              {heroImages.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setSlide(i)}
                  className={`w-2.5 h-2.5 rounded-full ${
                    i === slide ? "bg-white" : "bg-white/40"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Filter */}
          <div>
            <select
              value={province}
              onChange={(e) => setProvince(e.target.value)}
              className="bg-white border border-purple-200 text-purple-700 text-sm px-4 py-2 rounded-xl shadow-sm outline-none cursor-pointer"
            >
              {provinces.map((p) => (
                <option key={p}>{p}</option>
              ))}
            </select>
          </div>

          <h2 className="text-purple-600 font-bold text-sm">
            Recommended for you
          </h2>

          {/* Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {filteredPosts.length === 0 ? (
              <p className="text-gray-400 text-sm col-span-4">
                ไม่พบผลลัพธ์ 😢
              </p>
            ) : (
              filteredPosts.map((post, i) => (
                <PostCard key={i} {...post} />
              ))
            )}
          </div>

        </div>

        {/* Sidebar */}
        <Sidebar />
      </div>
    </div>
  );
}

export default Home;