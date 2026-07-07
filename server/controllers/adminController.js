import pool from "../config/db.js";

export const getAdminData = async (req, res) => {
  try {
    const conn = await pool.getConnection();

    const users = await conn.query(
      "SELECT id, username, email, provider, role, created_at FROM users ORDER BY created_at DESC"
    );
    const posts = await conn.query(
      "SELECT * FROM posts ORDER BY created_at DESC"
    );

    conn.release();

    return res.json({
      success: true,
      users,
      posts,
    });
  } catch (err) {
    console.error("Admin Data Error:", err);
    return res.status(500).json({ success: false, message: "Server Error" });
  }
};

export const deletePost = async (req, res) => {
  try {
    const postId = req.params.id;
    const conn = await pool.getConnection();

    await conn.query("DELETE FROM posts WHERE post_id = ?", [postId]);
    conn.release();

    return res.json({ success: true, message: "Delete post success" });
  } catch (err) {
    console.error("Admin Delete Post Error:", err);
    return res.status(500).json({ success: false, message: "Server Error" });
  }
};

export const updateUserRole = async (req, res) => {
  try {
    const userId = req.params.id;
    const { role } = req.body;

    if (!role || !["user", "admin"].includes(role)) {
      return res.status(400).json({ success: false, message: "Invalid role" });
    }

    const conn = await pool.getConnection();
    await conn.query("UPDATE users SET role = ? WHERE id = ?", [role, userId]);
    const updatedUser = await conn.query("SELECT id, username, email, provider, role, created_at FROM users WHERE id = ?", [userId]);
    conn.release();

    if (!updatedUser || updatedUser.length === 0) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    return res.json({ success: true, user: updatedUser[0] });
  } catch (err) {
    console.error("Admin Update User Role Error:", err);
    return res.status(500).json({ success: false, message: "Server Error" });
  }
};

export const deleteUser = async (req, res) => {
  try {
    const userId = req.params.id;

    // Prevent admin from deleting themselves
    if (req.user && Number(req.user.id) === Number(userId)) {
      return res.status(400).json({ success: false, message: "Cannot delete your own admin account" });
    }

    const conn = await pool.getConnection();

    // Delete user's posts first
    await conn.query("DELETE FROM posts WHERE user_id = ?", [userId]);

    // Delete user
    const result = await conn.query("DELETE FROM users WHERE id = ?", [userId]);

    conn.release();

    return res.json({ success: true, message: "User and their posts deleted" });
  } catch (err) {
    console.error("Admin Delete User Error:", err);
    return res.status(500).json({ success: false, message: "Server Error" });
  }
};
