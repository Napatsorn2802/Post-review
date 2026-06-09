import { createContext, useState } from "react";

export const PostContext = createContext();

export function PostProvider({ children }) {
  const [posts, setPosts] = useState([]);

  // ✅ เพิ่มโพสต์
  const addPost = (newPost) => {
    const postWithId = {
      ...newPost,
      id: Date.now(), // สร้าง id
      likedBy: [] // เก็บคนที่กดไลก์
    };

    setPosts((prev) => [postWithId, ...prev]);
  };

  // ✅ ลบโพสต์
  const deletePost = (id) => {
    setPosts((prev) => prev.filter((p) => p.id !== id));
  };

  // ✅ กดไลก์
  const toggleLike = (id, username) => {
    setPosts((prev) =>
      prev.map((post) => {
        if (post.id === id) {
          const isLiked = post.likedBy.includes(username);

          return {
            ...post,
            likedBy: isLiked
              ? post.likedBy.filter((u) => u !== username)
              : [...post.likedBy, username]
          };
        }
        return post;
      })
    );
  };

  return (
    <PostContext.Provider
      value={{
        posts,
        addPost,
        deletePost,   // ✅ ใช้ใน Profile
        toggleLike    // ✅ ใช้ทำปุ่ม ❤️
      }}
    >
      {children}
    </PostContext.Provider>
  );
}