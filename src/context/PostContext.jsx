import { createContext, useState, useEffect } from "react";
import { fetchPosts, togglePostLike } from "../api/postApi";

export const PostContext = createContext();

export function PostProvider({ children }) {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const loadPosts = async () => {
      try {
        const data = await fetchPosts();
        if (data.success) {
          setPosts(
            data.posts.map((post) => ({
              ...post,
              id: post.post_id,
              images: JSON.parse(post.images || "[]"),
              likedBy: JSON.parse(post.liked_by || "[]"),
            }))
          );
        }
      } catch (err) {
        console.error("Load posts error", err);
      }
    };

    loadPosts();
  }, []);

  // เพิ่มโพสต์
  const addPost = (newPost) => {
    const postWithId = {
      ...newPost,
      id: newPost.post_id || newPost.id || Date.now(),
      likedBy: newPost.likedBy || [],
    };

    setPosts((prev) => [postWithId, ...prev]);
  };

  // ลบโพสต์
  const deletePost = (id) => {
    setPosts((prev) => prev.filter((post) => post.id !== id));
  };

  // กดถูกใจ
  const toggleLike = async (id, username) => {
    if (!username) return;

    const token = localStorage.getItem("token");

    try {
      const res = await togglePostLike(id, token);
      if (res.success) {
        const updated = res.post;
        const updatedId = updated.post_id ?? updated.id;

        setPosts((prev) =>
          prev.map((p) => {
            const currentId = p.id ?? p.post_id;
            if (currentId === updatedId) {
              const likedByValue = Array.isArray(updated.liked_by)
                ? updated.liked_by
                : JSON.parse(updated.liked_by || "[]");

              return {
                ...p,
                likedBy: likedByValue,
              };
            }
            return p;
          })
        );
      }
    } catch (err) {
      console.error("Toggle like failed", err);
    }
  };

  // อัปเดตชื่อและรูปโปรไฟล์ในโพสต์ทั้งหมด
  const updatePostUser = (oldName, newName, image) => {
  setPosts((prev) =>
    prev.map((post) =>
      post.username === oldName
        ? {
            ...post,
            username: newName,
            profileImage: image,
          }
        : post
    )
  );
};

  return (
    <PostContext.Provider
      value={{
        posts,
        addPost,
        deletePost,
        toggleLike,
        updatePostUser,
      }}
    >
      {children}
    </PostContext.Provider>
  );
}