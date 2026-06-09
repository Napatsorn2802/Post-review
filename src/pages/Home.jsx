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
  "ทั้งหมด",
  "โรงแรมที่พัก",
  "ทะเล",
  "น้ำตก",
  "ภูเขา",
  "วัด",
  "คาเฟ่",
  "ร้านอาหาร",
  "สวนสนุก",
  "สวนน้ำ",
  "สวนสัตว์",
];

function Home() {
  const { posts } = useContext(PostContext);

  const [slide, setSlide] = useState(0);
  const [province, setProvince] = useState("ทั้งหมด");

  const [searchParams] = useSearchParams();
  const search = searchParams.get("search") || "";

  const keyword = search.toLowerCase();

  const prevSlide = () =>
    setSlide((s) => (s - 1 + heroImages.length) % heroImages.length);

  const nextSlide = () =>
    setSlide((s) => (s + 1) % heroImages.length);

  // ✅ FIX filter ไม่ให้พัง
  const filteredPosts = posts.filter((p) => {
    const matchProvince =
      province === "ทั้งหมด" || p.location?.includes(province);

    // 🔥 ถ้าไม่ได้ค้น → แสดงหมด
    if (!keyword) return matchProvince;

    const matchSearch =
      p.title?.toLowerCase().includes(keyword) ||
      p.placeName?.toLowerCase().includes(keyword) ||
      p.category?.toLowerCase().includes(keyword);

    return matchProvince && matchSearch;
  });

  return (
    <div className="min-h-screen bg-purple-100">
      <Navbar />

      <div className="flex gap-4 p-4 max-w-screen-xl mx-auto">

        {/* MAIN */}
        <div className="flex-1 flex flex-col gap-4">

          {/* HERO */}
          <div className="relative rounded-2xl overflow-hidden shadow-md h-[320px]">
            <img
              src={heroImages[slide]}
              className="w-full h-full object-cover"
            />

            <button
              onClick={prevSlide}
              className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/80 w-9 h-9 rounded-full"
            >
              ‹
            </button>

            <button
              onClick={nextSlide}
              className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/80 w-9 h-9 rounded-full"
            >
              ›
            </button>
          </div>

          {/* FILTER */}
          <select
            value={province}
            onChange={(e) => setProvince(e.target.value)}
            className="bg-white border px-4 py-2 rounded-xl"
          >
            {provinces.map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>

          <h2 className="text-purple-600 font-bold text-sm">
            Recommended for you
          </h2>

          {/* POSTS */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {filteredPosts.length === 0 ? (
              <p className="text-gray-400 col-span-4 text-sm">
                ไม่พบผลลัพธ์ 😢
              </p>
            ) : (
              filteredPosts.map((post) => (
                <PostCard
                  key={post.id}
                  {...post}
                  id={post.id} // ✅ ใช้ id จริง
                />
              ))
            )}
          </div>

        </div>

        {/* SIDEBAR */}
        <Sidebar />
      </div>
    </div>
  );
}

export default Home;