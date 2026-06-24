import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom"; // ✅ เพิ่ม
import { PostContext } from "../context/PostContext";
import { AuthContext } from "../context/AuthContext";

function Profile() {
  const { posts, deletePost } = useContext(PostContext);
  const { user, updateName, updateImage } = useContext(AuthContext);

  const navigate = useNavigate(); // ✅ เพิ่ม

  const [tab, setTab] = useState("posts");
  const [editing, setEditing] = useState(false);
  const [tempName, setTempName] = useState(user.name);

  // 🔥 โพสต์ของฉัน
  const myPosts = posts.filter(
    (p) => p.username === user.name
  );

  // 🔥 โพสต์ที่กดไลก์
  const likedPosts = posts.filter(
    (p) => p.likedBy?.includes(user.name)
  );

  const data = tab === "posts" ? myPosts : likedPosts;

  const handleDelete = (id) => {
    if (window.confirm("ลบโพสต์นี้?")) {
      deletePost(id);
    }
  };

  return (
    // 🟢 แก้ตรงนี้: ให้ Div นอกสุดคุมสีพื้นหลังและตัวหนังสือให้เต็มความกว้างหน้าจอ (w-full min-h-screen)
    <div className="w-full min-h-screen bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-200 transition-colors">
      
      {/* 🟢 คลาสเดิมของคุณ (p-6 max-w-5xl mx-auto) ถูกนำมาครอบส่วนเนื้อหาตรงนี้แทน เพื่อให้จัดกึ่งกลางสวยงามเหมือนเดิม */}
      <div className="p-6 max-w-5xl mx-auto">

        {/* HEADER */}
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-6">

            {/* PROFILE IMAGE */}
            <label className="cursor-pointer">
              {user.profileImage ? (
                <img
                  src={user.profileImage}
                  className="w-24 h-24 rounded-full object-cover"
                />
              ) : (
                <div className="w-24 h-24 bg-purple-300 rounded-full flex items-center justify-center text-white text-2xl">
                  {user.name.charAt(0)}
                </div>
              )}

              <input
                type="file"
                hidden
                onChange={(e) => updateImage(e.target.files[0])}
              />
            </label>

            {/* NAME */}
            <div>
              {editing ? (
                <div className="flex gap-2">
                  <input
                    value={tempName}
                    onChange={(e) => setTempName(e.target.value)}
                    className="border px-2 py-1 rounded text-black" // เพิ่ม text-black เพื่อให้พิมพ์ในโหมดมืดเห็นชัดเจน
                  />
                  <button
                    onClick={() => {
                      updateName(tempName);
                      setEditing(false);
                    }}
                    className="bg-purple-500 text-white px-2 rounded"
                  >
                    Save
                  </button>
                </div>
              ) : (
                <>
                  <h2 className="text-xl font-bold">{user.name}</h2>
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

          <button className="bg-red-400 text-white px-4 py-2 rounded">
            Logout
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-6 border-b mb-6 dark:border-gray-700">
          <button
            onClick={() => setTab("posts")}
            className={tab === "posts" ? "font-bold text-purple-600 dark:text-purple-400" : ""}
          >
            โพสต์ของฉัน
          </button>

          <button
            onClick={() => setTab("likes")}
            className={tab === "likes" ? "font-bold text-purple-600 dark:text-purple-400" : ""}
          >
            ถูกใจ
          </button>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {data.length === 0 ? (
            <p className="text-gray-400 col-span-3 text-center">
              ยังไม่มีโพสต์ 😢
            </p>
          ) : (
            data.map((post) => (
              <div
                key={post.id}
                className="relative group cursor-pointer"
                onClick={() => navigate(`/post/${post.id}`)} // ✅ กดแล้วไปหน้าโพสต์
              >

                {/* รูป */}
                <img
                  src={post.images?.[0]}
                  className="w-full h-40 object-cover rounded-xl"
                />

                {/* overlay ลบ */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition rounded-xl flex items-center justify-center">
                  <button
                    onClick={(e) => {
                      e.stopPropagation(); // ✅ กันไม่ให้เด้งหน้า
                      handleDelete(post.id);
                    }}
                    className="opacity-0 group-hover:opacity-100 bg-red-500 text-white text-xs px-3 py-1 rounded"
                  >
                    ลบ
                  </button>
                </div>

              </div>
            ))
          )}
        </div>
        
      </div>
    </div>
  );
}

export default Profile;