import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { PostContext } from "../context/PostContext";
import { AuthContext } from "../context/AuthContext";

function Profile() {
  const { posts, deletePost } = useContext(PostContext);
  const { user, updateName, updateImage } = useContext(AuthContext);

  const navigate = useNavigate();

  const [tab, setTab] = useState("posts");
  const [editing, setEditing] = useState(false);
  const [tempName, setTempName] = useState(user.name);

  // โพสต์ของฉัน
  const myPosts = posts.filter(
    (p) => p.username === user.name
  );

  // คะแนนเฉลี่ย
  const avgRating =
    myPosts.length > 0
      ? (
          myPosts.reduce((sum, post) => sum + post.rating, 0) /
          myPosts.length
        ).toFixed(1)
      : 0;

  // โพสต์ที่ถูกใจ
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
    <div className="w-full min-h-screen bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-200 transition-colors">

      <div className="p-6 max-w-5xl mx-auto">

        {/* HEADER */}
        <div className="flex justify-between items-start mb-8">

          <div className="flex items-center gap-6">

            {/* รูปโปรไฟล์ */}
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

            {/* ข้อมูล */}
            <div>

              {editing ? (
                <div className="flex gap-2">
                  <input
                    value={tempName}
                    onChange={(e) => setTempName(e.target.value)}
                    className="border px-2 py-1 rounded text-black"
                  />

                  <button
                    onClick={() => {
                      updateName(tempName);
                      setEditing(false);
                    }}
                    className="bg-purple-500 text-white px-3 rounded"
                  >
                    Save
                  </button>
                </div>
              ) : (
                <>
                  <h2 className="text-3xl font-bold">
                    {user.name}
                  </h2>

                  <button
                    onClick={() => setEditing(true)}
                    className="text-sm text-gray-400 underline mt-1"
                  >
                    Edit name
                  </button>
                </>
              )}

              {/* ====== สถิติ ====== */}
              <div className="flex gap-6 mt-5">

                <div className="text-center">
                  <p className="text-2xl font-bold text-purple-600">
                    {myPosts.length}
                  </p>

                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Posts
                  </p>
                </div>

                <div className="text-center">
                  <p className="text-2xl font-bold text-yellow-500">
                    ⭐ {avgRating}
                  </p>

                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Rating
                  </p>
                </div>

              </div>

            </div>
          </div>

          <button className="bg-red-400 hover:bg-red-500 text-white px-4 py-2 rounded-lg">
            Logout
          </button>

        </div>

        {/* Tabs */}
        <div className="flex gap-6 border-b dark:border-gray-700 mb-6">

          <button
            onClick={() => setTab("posts")}
            className={`pb-2 ${
              tab === "posts"
                ? "font-bold text-purple-600 border-b-2 border-purple-600"
                : ""
            }`}
          >
            โพสต์ของฉัน
          </button>

          <button
            onClick={() => setTab("likes")}
            className={`pb-2 ${
              tab === "likes"
                ? "font-bold text-purple-600 border-b-2 border-purple-600"
                : ""
            }`}
          >
            ถูกใจ
          </button>

        </div>

        {/* GRID */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-5">

          {data.length === 0 ? (
            <p className="col-span-4 text-center text-gray-400">
              ยังไม่มีโพสต์ 😢
            </p>
          ) : (
            data.map((post) => (
              <div
                key={post.id}
                onClick={() => navigate(`/post/${post.id}`)}
                className="relative group cursor-pointer"
              >

                <img
                  src={post.images?.[0]}
                  className="w-full h-48 object-cover rounded-xl"
                />

                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition rounded-xl flex items-center justify-center">

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDelete(post.id);
                    }}
                    className="opacity-0 group-hover:opacity-100 bg-red-500 text-white px-3 py-1 rounded"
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