import { useContext } from "react";
import { PostContext } from "../context/PostContext";
import { AuthContext } from "../context/AuthContext";

function Sidebar() {
  const { posts } = useContext(PostContext);
  const { user } = useContext(AuthContext); // ✅ ใช้ user กลาง

  if (!user) return null;

  const myPosts = posts.filter((post) => post.username === user.name);

  return (
    <div className="w-64 bg-[#EDE8FB] min-h-screen p-4 flex flex-col items-center gap-4">
      
      {/* Profile */}
      <div className="w-full bg-white rounded-xl p-4 flex flex-col items-center gap-3">
        
        {/* รูป */}
        {user.profileImage ? (
          <img
            src={user.profileImage}
            className="w-20 h-20 rounded-full object-cover"
          />
        ) : (
          <div className="w-20 h-20 rounded-full bg-yellow-300 flex items-center justify-center text-2xl">
            {user.name.charAt(0)}
          </div>
        )}

        {/* ชื่อ */}
        <p className="bg-purple-400 text-white px-4 py-1 rounded-full font-semibold">
          {user.name}
        </p>

        {/* stats */}
        <div className="flex gap-3 mt-2">
          <div className="bg-[#C4BBEE] px-3 py-1 rounded-full text-sm font-semibold">
            {myPosts.length} Posts
          </div>
          <div className="bg-[#C4BBEE] px-3 py-1 rounded-full text-sm font-semibold">
            ⭐ {myPosts.length > 0
              ? (myPosts.reduce((sum, p) => sum + p.rating, 0) / myPosts.length).toFixed(1)
              : 0}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Sidebar;