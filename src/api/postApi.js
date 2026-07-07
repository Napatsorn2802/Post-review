const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export const fetchPosts = async () => {
  const res = await fetch(`${API_URL}/posts`);
  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(`Fetch posts failed ${res.status}: ${errorText}`);
  }
  return await res.json();
};

export const createPost = async (postData, token) => {
  const res = await fetch(`${API_URL}/posts`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(postData),
  });

  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(`Create post failed ${res.status}: ${errorText}`);
  }

  return await res.json();
};

export const togglePostLike = async (postId, token) => {
  const res = await fetch(`${API_URL}/posts/${postId}/like`, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(`Toggle like failed ${res.status}: ${errorText}`);
  }

  return res.json();
};
