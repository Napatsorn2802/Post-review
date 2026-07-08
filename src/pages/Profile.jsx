import { useState, useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { PostContext } from "../context/PostContext";
import { AuthContext } from "../context/AuthContext";

function Profile() {
  const { posts, deletePost, updatePostUser } = useContext(PostContext);
  const { user, updateName, updateImage, logout } = useContext(AuthContext);

  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate("/login");
    }
  }, [user, navigate]);

  const [tab, setTab] = useState("posts");
  const [showEdit, setShowEdit] = useState(false);
  const [tempName, setTempName] = useState(user?.username || "");
  const [tempImage, setTempImage] = useState(user?.profileImage || null);
  const [tempFile, setTempFile] = useState(null);

  // โพสต์ของฉัน (กรองจาก username)
  const myPosts = posts.filter(
    (p) => p.username === user?.username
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
    (p) => p.likedBy?.includes(user?.username)
  );

  const data = tab === "posts" ? myPosts : likedPosts;

  const handleDelete = (id) => {
    if (window.confirm("ลบโพสต์นี้?")) {
      deletePost(id);
    }
  };

  const openEdit = () => {
    setTempName(user?.username || "");
    setTempImage(user?.profileImage || null);
    setTempFile(null);
    setShowEdit(true);
  };

  const handlePickImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setTempFile(file);
    setTempImage(URL.createObjectURL(file));
  };

  const handleSaveProfile = () => {
  const finalImage = tempFile
    ? URL.createObjectURL(tempFile)
    : user?.profileImage;

  if (tempFile) {
    updateImage(tempFile);
  }

  if (tempName.trim() && tempName !== user?.username) {
    updateName(tempName.trim());
  }

  updatePostUser(
    user.username,
    tempName.trim() || user.username,
    finalImage
  );

  setShowEdit(false); // <-- เพิ่มบรรทัดนี้กลับเข้าไป
};

  const handleLogoutClick = () => {
    if (window.confirm("คุณต้องการออกจากระบบใช่หรือไม่?")) {
      if (logout) {
        logout();
      } else {
        localStorage.clear();
        navigate("/login");
      }
    }
  };

  return (
    <div className="w-full min-h-screen bg-white dark:bg-[#241A30] text-[#2B2438] dark:text-gray-200 transition-colors">

      <div className="p-6 max-w-5xl mx-auto">

        {/* HEADER */}
        <div className="flex justify-between items-start mb-8">

          <div className="flex items-center gap-6 sm:gap-10">

            {/* รูปโปรไฟล์ */}
            {user?.profileImage ? (
              <img
                src={user.profileImage}
                alt="Profile"
                className="w-24 h-24 sm:w-32 sm:h-32 rounded-full object-cover ring-2 ring-[#C9C7EA] dark:ring-[#3E2646] shadow-sm"
              />
            ) : (
              <div
                className="w-24 h-24 sm:w-32 sm:h-32 rounded-full flex items-center justify-center text-white text-3xl font-semibold shadow-sm"
                style={{ background: "linear-gradient(135deg, #6B3F74 0%, #C9C7EA 100%)" }}
              >
                {user?.username ? user.username.charAt(0).toUpperCase() : "?"}
              </div>
            )}

            {/* ข้อมูล */}
            <div>

              <div className="flex items-center gap-4 flex-wrap">
                <h2 className="text-2xl sm:text-3xl font-bold text-[#2B2438] dark:text-white">
                  {user?.username || "Guest"}
                </h2>

                <button
                  onClick={openEdit}
                  className="text-sm font-semibold px-4 py-1.5 rounded-lg bg-[#F4F3F8] dark:bg-[#2A1F35] hover:bg-[#E8E4F8] dark:hover:bg-[#3E2646] text-[#6B3F74] dark:text-[#F5E1A4] transition"
                >
                  แก้ไขโปรไฟล์
                </button>
              </div>

              {/* ====== สถิติ ====== */}
              <div className="flex gap-8 mt-5">

                <div className="text-center sm:text-left">
                  <span className="text-lg font-bold text-[#6B3F74] dark:text-[#C9C7EA]">
                    {myPosts.length}
                  </span>{" "}
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    Posts
                  </span>
                </div>

                <div className="text-center sm:text-left">
                  <span className="text-lg font-bold text-[#E8C876]">
                    ⭐ {avgRating}
                  </span>{" "}
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    Rating
                  </span>
                </div>

              </div>

            </div>
          </div>

          <button 
            onClick={handleLogoutClick}
            className="bg-[#B3435C] hover:bg-[#9C3850] text-white px-4 py-2 rounded-lg shadow-sm hover:shadow-md transition"
          >
            Logout
          </button>

        </div>

        {/* Tabs */}
        <div className="flex gap-6 border-b border-gray-200 dark:border-[#3E2646] mb-6">

          <button
            onClick={() => setTab("posts")}
            className={`pb-2 transition ${
              tab === "posts"
                ? "font-bold text-[#6B3F74] dark:text-[#F5E1A4] border-b-2 border-[#6B3F74] dark:border-[#F5E1A4]"
                : "text-gray-500 dark:text-gray-400 hover:text-[#6B3F74] dark:hover:text-[#C9C7EA]"
            }`}
          >
            โพสต์ของฉัน
          </button>

          <button
            onClick={() => setTab("likes")}
            className={`pb-2 transition ${
              tab === "likes"
                ? "font-bold text-[#6B3F74] dark:text-[#F5E1A4] border-b-2 border-[#6B3F74] dark:border-[#F5E1A4]"
                : "text-gray-500 dark:text-gray-400 hover:text-[#6B3F74] dark:hover:text-[#C9C7EA]"
            }`}
          >
            ถูกใจ
          </button>

        </div>

        {/* GRID */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-5">

          {data.length === 0 ? (
            <p className="col-span-4 text-center text-gray-400 py-10">
              ยังไม่มีโพสต์ 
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
                  alt="Post content"
                  className="w-full h-48 object-cover rounded-xl shadow-sm group-hover:shadow-md transition"
                />

                <div className="absolute inset-0 bg-black/0 group-hover:bg-[#241A30]/50 transition rounded-xl flex items-center justify-center">

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDelete(post.id);
                    }}
                    className="opacity-0 group-hover:opacity-100 bg-[#B3435C] text-white px-3 py-1 rounded transition"
                  >
                    ลบ
                  </button>

                </div>

              </div>
            ))
          )}

        </div>

      </div>

      {/* ===== EDIT PROFILE MODAL ===== */}
      {showEdit && (
        <div
          className="fixed inset-0 bg-[#241A30]/50 flex items-center justify-center z-50 p-4"
          onClick={() => setShowEdit(false)}
        >
          <div
            className="bg-white dark:bg-[#2A1F35] rounded-2xl shadow-xl w-full max-w-md p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-xl font-bold mb-6 text-[#2B2438] dark:text-white">แก้ไขโปรไฟล์</h3>

            {/* รูปภาพ + ปุ่มเปลี่ยนรูป */}
            <div className="flex items-center gap-4 bg-[#F4F3F8] dark:bg-[#3E2646]/40 rounded-xl p-4 mb-6">
              {tempImage ? (
                <img
                  src={tempImage}
                  alt="Temporary avatar"
                  className="w-16 h-16 rounded-full object-cover"
                />
              ) : (
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center text-white text-xl"
                  style={{ background: "linear-gradient(135deg, #8A6B95 0%, #C9C7EA 100%)" }}
                >
                  {(tempName || user?.username || "?").charAt(0).toUpperCase()}
                </div>
              )}

              <div className="flex-1">
                <p className="font-semibold text-[#2B2438] dark:text-white">{tempName || user?.username}</p>
              </div>

              <label className="cursor-pointer text-sm font-semibold text-[#6B3F74] hover:text-[#4A3153] dark:text-[#C9C7EA] dark:hover:text-[#F5E1A4]">
                เปลี่ยนรูปภาพ
                <input
                  type="file"
                  accept="image/*"
                  hidden
                  onChange={handlePickImage}
                />
              </label>
            </div>

            {/* ชื่อผู้ใช้ */}
            <label className="block text-sm font-medium mb-2 text-[#2B2438] dark:text-gray-200">Username</label>
            <input
              value={tempName}
              onChange={(e) => setTempName(e.target.value)}
              className="w-full border border-[#C9C7EA] dark:border-[#3E2646] bg-[#F4F3F8] dark:bg-[#2A1F35] px-3 py-2 rounded-lg outline-none focus:ring-2 focus:ring-[#6B3F74]/40 mb-6 dark:text-white"
            />

            {/* ปุ่มทำรายการ */}
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowEdit(false)}
                className="px-4 py-2 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-[#F4F3F8] dark:hover:bg-[#3E2646] transition"
              >
                ยกเลิก
              </button>
              <button
                onClick={handleSaveProfile}
                className="px-5 py-2 rounded-lg text-white font-semibold shadow-md shadow-[#6B3F74]/25 hover:brightness-105 transition"
                style={{ background: "linear-gradient(90deg, #6B3F74 0%, #8E8CC9 100%)" }}
              >
                บันทึก
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default Profile;