const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export const fetchAdminData = async (token) => {
  const res = await fetch(`${API_URL}/admin`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(`Fetch admin data failed ${res.status}: ${errorText}`);
  }

  return res.json();
};

export const deleteAdminPost = async (postId, token) => {
  const res = await fetch(`${API_URL}/admin/posts/${postId}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(`Delete post failed ${res.status}: ${errorText}`);
  }

  return res.json();
};

export const updateAdminUserRole = async (userId, role, token) => {
  const res = await fetch(`${API_URL}/admin/users/${userId}/role`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ role }),
  });

  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(`Update user role failed ${res.status}: ${errorText}`);
  }

  return res.json();
};

export const deleteAdminUser = async (userId, token) => {
  const res = await fetch(`${API_URL}/admin/users/${userId}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(`Delete user failed ${res.status}: ${errorText}`);
  }

  return res.json();
};
