import { useContext, useState } from "react";
import { PostContext } from "../context/PostContext";
import { AuthContext } from "../context/AuthContext";

function Sidebar() {
  const { posts } = useContext(PostContext);

  const [username, setUsername] = useState("User");
  const [isEditing, setIsEditing] = useState(false);

  const myPosts = posts.filter((post) => post.username === username);

  return (
    <div className="w-64 bg-[#EDE8FB] min-h-screen p-4 flex flex-col items-center gap-4">
      
      {/* Profile */}
      <div className="w-full bg-white rounded-xl p-4 flex flex-col items-center gap-3">
        <div className="w-20 h-20 rounded-full bg-yellow-300 flex items-center justify-center text-2xl">
          😊
        </div>

        {isEditing ? (
          <div className="w-full flex flex-col gap-2">
            <input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="border border-purple-200 rounded-lg px-2 py-1 text-center"
            />
            <button
              onClick={() => setIsEditing(false)}
              className="bg-purple-400 text-white rounded-full py-1"
            >
              Save
            </button>
          </div>
        ) : (
          <>
            <p className="bg-purple-400 text-white px-4 py-1 rounded-full font-semibold">
              {username}
            </p>
            <button
              onClick={() => setIsEditing(true)}
              className="text-xs text-gray-400 underline"
            >
              Edit name
            </button>
          </>
        )}

        <div className="flex gap-3 mt-2">
          <div className="bg-[#C4BBEE] text-[#2A1F6B] px-3 py-1 rounded-full text-sm font-semibold">
            {myPosts.length} Posts
          </div>
          <div className="bg-[#C4BBEE] text-[#2A1F6B] px-3 py-1 rounded-full text-sm font-semibold">
            ⭐ {myPosts.length > 0
              ? (myPosts.reduce((sum, p) => sum + p.rating, 0) / myPosts.length).toFixed(1)
              : 0}
          </div>
        </div>
      </div>

      {/* โพสต์ของ user */}
      <div className="w-full flex flex-col gap-3">
        {myPosts.length === 0 ? (
          <p className="text-[#4A3A9A] text-sm">ยังไม่มีโพสต์</p>
        ) : (
          myPosts.map((post, i) => (
            <div key={i} className="bg-[#E8E4F8] border border-[#C4BBEE] rounded-xl p-2">
              <img
                src={post.image}
                alt="post"
                className="w-full h-24 object-cover rounded-lg"
              />
              <p className="text-sm font-semibold mt-1 text-[#2A1F6B]">{post.title}</p>
              <p className="text-xs text-[#4A3A9A]">{post.category}</p>
              <p className="text-yellow-500 text-sm">⭐ {post.rating}</p>
            </div>
          ))
        )}
      </div>

    </div>
  );
}

export default Sidebar;