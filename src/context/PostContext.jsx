import { createContext, useState } from "react";

export const PostContext = createContext();

export function PostProvider({ children }) {
  const [posts, setPosts] = useState([]);

  const addPost = (newPost) => {
    const postWithId = {
      ...newPost,
      id: Date.now(),
      likedBy: []
    };

    setPosts((prev) => [postWithId, ...prev]);
  };

  const deletePost = (id) => {
    setPosts((prev) => prev.filter((p) => p.id !== id));
  };

  const toggleLike = (id, username) => {
    setPosts((prev) =>
      prev.map((post) => {
        if (post.id === id) {
          const isLiked = post.likedBy?.includes(username);

          return {
            ...post,
            likedBy: isLiked
              ? post.likedBy.filter((u) => u !== username)
              : [...(post.likedBy || []), username]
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
        deletePost,
        toggleLike
      }}
    >
      {children}
    </PostContext.Provider>
  );
}