import { useEffect, useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { fetchAdminData, deleteAdminPost, updateAdminUserRole, deleteAdminUser } from "../api/adminApi";
import Navbar from "../components/Navbar";

function Admin() {
  const { user } = useContext(AuthContext);
  const [users, setUsers] = useState([]);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedPost, setSelectedPost] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      const token = localStorage.getItem("token");
      try {
        const data = await fetchAdminData(token);
        setUsers(data.users || []);
        setPosts(
          (data.posts || []).map((post) => ({
            ...post,
            id: post.post_id,
            images: post.images ? JSON.parse(post.images) : [],
            likedBy: post.liked_by ? JSON.parse(post.liked_by) : [],
          }))
        );
      } catch (err) {
        console.error(err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const handleRoleChange = async (userId, currentRole) => {
    const token = localStorage.getItem("token");
    const nextRole = currentRole === "admin" ? "user" : "admin";

    try {
      const result = await updateAdminUserRole(userId, nextRole, token);
      setUsers((prev) => prev.map((item) => (item.id === userId ? result.user : item)));
    } catch (err) {
      console.error(err);
      alert(err.message || "ไม่สามารถเปลี่ยนสิทธิ์ได้");
    }
  };

  const handleDeletePost = async (postId) => {
    const token = localStorage.getItem("token");
    if (!window.confirm("ลบโพสต์นี้จากระบบหรือไม่?")) return;
    try {
      await deleteAdminPost(postId, token);
      setPosts((prev) => prev.filter((post) => post.id !== postId));
    } catch (err) {
      console.error(err);
      alert(err.message || "ไม่สามารถลบโพสต์ได้");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F4F3F8] dark:bg-[#241A30] text-[#2B2438] dark:text-gray-200">
        <Navbar />
        <div className="p-6 max-w-6xl mx-auto">Loading admin panel...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F4F3F8] dark:bg-[#241A30] text-[#2B2438] dark:text-gray-200">
      <Navbar />

      <div className="p-6 max-w-6xl mx-auto space-y-6">
        <div className="bg-white dark:bg-[#2A1F35] rounded-3xl shadow shadow-[#6B3F74]/10 p-6">
          <h1 className="text-3xl font-bold text-[#6B3F74] dark:text-[#F5E1A4]">Admin Dashboard</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
            สวัสดี {user?.username}, คุณสามารถจัดการผู้ใช้และโพสต์ได้ที่นี่
          </p>
        </div>

        {error && (
          <div className="bg-[#F7DDE3] text-[#8A2C43] dark:bg-[#3E2130] dark:text-[#F0B8C4] rounded-2xl p-4">
            {error}
          </div>
        )}

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="bg-white dark:bg-[#2A1F35] rounded-3xl shadow shadow-[#6B3F74]/10 p-6">
            <h2 className="text-xl font-semibold mb-4 text-[#2B2438] dark:text-white">Users</h2>
            <div className="space-y-3">
              {users.length === 0 ? (
                <p className="text-gray-500 dark:text-gray-400">ยังไม่มีผู้ใช้</p>
              ) : (
                users.map((item) => (
                  <div key={item.id} className="flex flex-col gap-3 p-4 rounded-2xl border border-[#EDEBFA] dark:border-[#3E2646]">
                    <div className="flex flex-wrap justify-between gap-3 items-center">
                      <div>
                        <p className="font-semibold text-[#2B2438] dark:text-white">{item.username}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{item.email || "ไม่มีอีเมล"}</p>
                      </div>
                      <span className="text-sm px-3 py-1 rounded-full bg-[#C9C7EA]/50 text-[#6B3F74] dark:bg-[#3E2646] dark:text-[#F5E1A4]">
                        {item.role}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <button
                        onClick={() => handleRoleChange(item.id, item.role)}
                        className="rounded-full px-4 py-2 bg-[#6B3F74] text-white text-sm hover:bg-[#4A3153] transition"
                      >
                        {item.role === "admin" ? "Downgrade to user" : "Promote to admin"}
                      </button>
                      <button
                        onClick={async () => {
                          if (!confirm('ลบบัญชีผู้ใช้นี้หรือไม่?')) return;
                          const token = localStorage.getItem('token');
                          if (item.id === user?.id) { alert('ไม่สามารถลบบัญชีของคุณเองได้'); return; }
                          try {
                            await deleteAdminUser(item.id, token);
                            setUsers((prev) => prev.filter((u) => u.id !== item.id));
                            setPosts((prev) => prev.filter((p) => p.user_id !== item.id));
                            alert('ลบบัญชีเรียบร้อย');
                          } catch (err) {
                            console.error(err);
                            alert(err.message || 'ไม่สามารถลบบัญชีได้');
                          }
                        }}
                        className="rounded-full px-4 py-2 bg-[#B3435C] text-white text-sm hover:bg-[#9C3850] transition"
                      >
                        Delete Account
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="bg-white dark:bg-[#2A1F35] rounded-3xl shadow shadow-[#6B3F74]/10 p-6">
            <h2 className="text-xl font-semibold mb-4 text-[#2B2438] dark:text-white">Posts</h2>
            <div className="space-y-3">
              {posts.length === 0 ? (
                <p className="text-gray-500 dark:text-gray-400">ยังไม่มีโพสต์</p>
              ) : (
                posts.map((post) => (
                  <div
                    key={post.id}
                    className="rounded-2xl border border-[#EDEBFA] dark:border-[#3E2646] p-4 cursor-pointer hover:border-[#C9C7EA] dark:hover:border-[#6B3F74] transition-colors"
                    onClick={() => setSelectedPost(post)}
                  >
                    <div className="flex justify-between items-start gap-3">
                      <div>
                        <p className="font-semibold text-[#2B2438] dark:text-white">{post.location}</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{post.category} • โดย {post.username}</p>
                      </div>
                      <button
                        onClick={(e) => { e.stopPropagation(); handleDeletePost(post.id); }}
                        className="text-sm rounded-full px-3 py-2 bg-[#B3435C] text-white hover:bg-[#9C3850] transition"
                      >
                        Delete
                      </button>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-300 mt-3 line-clamp-2">{post.title}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
      {selectedPost && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#241A30]/50">
          <div className="bg-white dark:bg-[#2A1F35] rounded-xl max-w-2xl w-full p-6">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-lg font-semibold text-[#2B2438] dark:text-white">{selectedPost.location} • {selectedPost.category}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">โดย {selectedPost.username}</p>
              </div>
              <div className="flex gap-2">
                <button onClick={() => setSelectedPost(null)} className="px-3 py-1 rounded bg-[#F4F3F8] dark:bg-[#3E2646] text-[#2B2438] dark:text-white hover:bg-[#E8E4F8] dark:hover:bg-[#4A3153] transition">Close</button>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-700 dark:text-gray-300">{selectedPost.title}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">Rating: {selectedPost.rating}</p>
              </div>
              <div className="space-y-2">
                {selectedPost.images && selectedPost.images.length > 0 ? (
                  <div className="grid grid-cols-2 gap-2">
                    {selectedPost.images.map((img, i) => (
                      <img key={i} src={img} className="w-full h-28 object-cover rounded" />
                    ))}
                  </div>
                ) : (
                  <div className="text-sm text-gray-400">No images</div>
                )}
              </div>
            </div>

            <div className="mt-4 flex gap-3">
              <button
                onClick={async () => {
                  if (!confirm('ลบโพสต์นี้หรือไม่?')) return;
                  const token = localStorage.getItem('token');
                  try {
                    await deleteAdminPost(selectedPost.id, token);
                    setPosts((prev) => prev.filter((p) => p.id !== selectedPost.id));
                    setSelectedPost(null);
                    alert('ลบโพสต์เรียบร้อย');
                  } catch (err) {
                    console.error(err);
                    alert(err.message || 'ไม่สามารถลบโพสต์ได้');
                  }
                }}
                className="px-4 py-2 bg-[#B3435C] text-white rounded hover:bg-[#9C3850] transition"
              >
                Delete Post
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Admin;