import { useState, useContext } from "react";
import { PostContext } from "../context/PostContext";

function Profile() {
  const { posts, deletePost } = useContext(PostContext);

  const [tab, setTab] = useState("posts");
  const [username, setUsername] = useState("User");
  const [editing, setEditing] = useState(false);
  const [isLogin, setIsLogin] = useState(true);

  // ✅ ใช้ username filter (ชั่วคราวก่อนมี auth จริง)
  const myPosts = posts.filter((p) => p.username === username);

  const likedPosts = posts.filter((p) =>
    p.likedBy?.includes(username)
  );

  const data = tab === "posts" ? myPosts : likedPosts;

  const handleDelete = (id) => {
    if (window.confirm("ลบโพสต์นี้?")) {
      deletePost(id);
    }
  };

  return (
    <div className="p-6">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">

        {/* ซ้าย */}
        <div className="flex items-center gap-6">
          <div className="w-24 h-24 bg-purple-300 rounded-full"></div>

          <div>
            {editing ? (
              <div className="flex gap-2">
                <input
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="border px-2 py-1 rounded"
                />
                <button
                  onClick={() => setEditing(false)}
                  className="bg-purple-500 text-white px-2 rounded"
                >
                  Save
                </button>
              </div>
            ) : (
              <>
                <h2 className="text-xl font-bold">{username}</h2>
                <button
                  onClick={() => setEditing(true)}
                  className="text-sm text-gray-400 underline"
                >
                  Edit name
                </button>
              </>
            )}
          </div>
        </div>

        {/* ขวา */}
        <div>
          {isLogin ? (
            <button
              onClick={() => setIsLogin(false)}
              className="bg-red-400 text-white px-4 py-2 rounded"
            >
              Logout
            </button>
          ) : (
            <button
              onClick={() => setIsLogin(true)}
              className="bg-green-400 text-white px-4 py-2 rounded"
            >
              Login
            </button>
          )}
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
        {data.length === 0 ? (
          <p className="text-gray-400">ยังไม่มีโพสต์</p>
        ) : (
          data.map((post) => (
            <div key={post.id} className="relative">
              <img
                src={post.image}
                alt=""
                className="w-full h-full object-cover rounded-lg"
              />

              {/* ปุ่มลบ */}
              <button
                onClick={() => handleDelete(post.id)}
                className="absolute top-2 right-2 bg-red-500 text-white text-xs px-2 py-1 rounded"
              >
                ลบ
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Profile;