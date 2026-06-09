import { useState, useContext } from "react";
import { PostContext } from "../context/PostContext";
import { AuthContext } from "../context/AuthContext";

function Profile() {
  const { posts, deletePost } = useContext(PostContext);
  const { user, updateName, updateImage } = useContext(AuthContext);

  const [tab, setTab] = useState("posts");
  const [editing, setEditing] = useState(false);
  const [tempName, setTempName] = useState(user.name);

  const myPosts = posts.filter((p) => p.username === user.name);
  const likedPosts = posts.filter((p) => p.likedBy?.includes(user.name));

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

        <div className="flex items-center gap-6">

          {/* ✅ รูป + เปลี่ยนรูป */}
          <div>
            <label>
              {user.profileImage ? (
                <img
                  src={user.profileImage}
                  className="w-24 h-24 rounded-full object-cover cursor-pointer"
                />
              ) : (
                <div className="w-24 h-24 bg-purple-300 rounded-full flex items-center justify-center cursor-pointer">
                  {user.name.charAt(0)}
                </div>
              )}
              <input
                type="file"
                hidden
                onChange={(e) => updateImage(e.target.files[0])}
              />
            </label>
          </div>

          {/* ✅ ชื่อ */}
          <div>
            {editing ? (
              <div className="flex gap-2">
                <input
                  value={tempName}
                  onChange={(e) => setTempName(e.target.value)}
                  className="border px-2 py-1 rounded"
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

        {/* Login/Logout */}
        <button className="bg-red-400 text-white px-4 py-2 rounded">
          Logout
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-6 border-b mb-6">
        <button onClick={() => setTab("posts")}>โพสต์ของฉัน</button>
        <button onClick={() => setTab("likes")}>ถูกใจ</button>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-3 gap-4">
        {data.map((post) => (
          <div key={post.id} className="relative">
            <img src={post.image} className="rounded-lg" />

            <button
              onClick={() => handleDelete(post.id)}
              className="absolute top-2 right-2 bg-red-500 text-white text-xs px-2 py-1 rounded"
            >
              ลบ
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Profile;