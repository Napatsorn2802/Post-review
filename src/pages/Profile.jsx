import { useState } from "react";

function Profile() {
  const [tab, setTab] = useState("posts");

  // mock data (เดี๋ยวค่อยดึงจาก DB)
  const myPosts = [
    "https://picsum.photos/300?1",
    "https://picsum.photos/300?2",
    "https://picsum.photos/300?3",
  ];

  const likedPosts = [
    "https://picsum.photos/300?4",
    "https://picsum.photos/300?5",
  ];

  const data = tab === "posts" ? myPosts : likedPosts;

  return (
    <div className="p-6">

      {/* Header */}
      <div className="flex items-center gap-6 mb-6">
        <div className="w-24 h-24 bg-purple-300 rounded-full"></div>

        <div>
          <h2 className="text-xl font-bold">username</h2>
          <p className="text-gray-500 text-sm">My profile</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-6 border-b mb-6">
        <button
          onClick={() => setTab("posts")}
          className={`pb-2 ${
            tab === "posts"
              ? "border-b-2 border-purple-500 text-purple-600"
              : "text-gray-400"
          }`}
        >
          โพสต์ของฉัน
        </button>

        <button
          onClick={() => setTab("likes")}
          className={`pb-2 ${
            tab === "likes"
              ? "border-b-2 border-purple-500 text-purple-600"
              : "text-gray-400"
          }`}
        >
          ถูกใจ
        </button>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-3 gap-4">
        {data.map((img, index) => (
          <div key={index} className="w-full aspect-square">
            <img
              src={img}
              alt=""
              className="w-full h-full object-cover rounded-lg"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Profile;