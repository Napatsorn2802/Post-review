import pool from "../config/db.js";

export const getPosts = async (req, res) => {
  try {
    const conn = await pool.getConnection();
    const posts = await conn.query("SELECT * FROM posts ORDER BY created_at DESC");
    conn.release();

    return res.json({ success: true, posts });
  } catch (err) {
    console.error("Get Posts Error:", err);
    return res.status(500).json({ success: false, message: "Server Error" });
  }
};

export const createPost = async (req, res) => {
  try {
    const { title, category, location, images, rating, profileImage } = req.body;
    const user = req.user;

    if (!title || !category || !location || !images || images.length === 0) {
      return res.status(400).json({ success: false, message: "กรุณากรอกข้อมูลให้ครบถ้วน" });
    }

    const conn = await pool.getConnection();
    const result = await conn.query(
      `INSERT INTO posts (user_id, username, profileImage, title, category, location, review_text, images, rating) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [user.id, user.username, profileImage || null, title, category, location, title, JSON.stringify(images), rating]
    );

    const insertId = result.insertId;
    const newPostRows = await conn.query("SELECT * FROM posts WHERE post_id = ?", [insertId]);
    conn.release();

    return res.json({ success: true, post: newPostRows[0] });
  } catch (err) {
    console.error("Create Post Error:", err);
    console.error(err.stack);
    return res.status(500).json({ success: false, message: "Server Error" });
  }
};
