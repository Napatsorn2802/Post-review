import { useState, useContext } from "react";
import { PostContext } from "../context/PostContext";
import { useSearchParams } from "react-router-dom";

import Navbar from "../components/Navbar";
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

  const [searchParams] = useSearchParams();
  const search = searchParams.get("search") || "";
  const keyword = search.toLowerCase();

  const prevSlide = () =>
    setSlide((s) => (s - 1 + heroImages.length) % heroImages.length);

  const nextSlide = () =>
    setSlide((s) => (s + 1) % heroImages.length);

  const filteredPosts = posts.filter((p) => {
    const matchProvince =
      province === "ทั้งหมด" || p.location?.includes(province);

    if (!keyword) return matchProvince;

    const matchSearch =
      p.title?.toLowerCase().includes(keyword) ||
      p.location?.toLowerCase().includes(keyword) ||
      p.category?.toLowerCase().includes(keyword);

    return matchProvince && matchSearch;
  });

  return (
    <div className="min-h-screen bg-[#F4F3F8] dark:bg-[#241A30] transition">

      <Navbar />

      <div className="flex flex-col lg:flex-row gap-4 p-4 max-w-screen-xl mx-auto">

        {/* MAIN */}
        <div className="flex-1 flex flex-col gap-4">

          {/* HERO */}
          <div className="relative rounded-2xl overflow-hidden shadow-md shadow-[#6B3F74]/20 h-[320px]">
            <img src={heroImages[slide]} className="w-full h-full object-cover" />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{ background: "linear-gradient(180deg, rgba(107,63,116,0) 55%, rgba(42,31,53,0.45) 100%)" }}
            />

            <button
              onClick={prevSlide}
              className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/85 dark:bg-[#3E2646] text-[#6B3F74] dark:text-[#F5E1A4] w-9 h-9 rounded-full hover:bg-[#F5E1A4]/80 dark:hover:bg-[#6B3F74] transition-colors"
            >
              ‹
            </button>

            <button
              onClick={nextSlide}
              className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/85 dark:bg-[#3E2646] text-[#6B3F74] dark:text-[#F5E1A4] w-9 h-9 rounded-full hover:bg-[#F5E1A4]/80 dark:hover:bg-[#6B3F74] transition-colors"
            >
              ›
            </button>
          </div>

          {/* FILTER */}
          <select
            value={province}
            onChange={(e) => setProvince(e.target.value)}
            className="bg-white dark:bg-[#2A1F35] dark:text-white border border-[#C9C7EA] dark:border-[#6B3F74] px-4 py-2 rounded-xl outline-none focus:ring-2 focus:ring-[#6B3F74]/30 transition-shadow"
          >
            {provinces.map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>

          <h2 className="text-[#6B3F74] dark:text-[#F5E1A4] font-bold text-sm">
            Recommended for you
          </h2>

          {/* POSTS */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {filteredPosts.length === 0 ? (
              <p className="text-gray-400 dark:text-gray-500 col-span-4 text-sm">
                ไม่พบผลลัพธ์ 
              </p>
            ) : (
              filteredPosts.map((post) => (
                <PostCard key={post.id} {...post} id={post.id} />
              ))
            )}
          </div>

        </div>

        
      </div>
    </div>
  );
}

export default Home;