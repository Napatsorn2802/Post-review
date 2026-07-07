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

export const toggleLike = async (req, res) => {
  try {
    const postId = req.params.id;
    const user = req.user;

    if (!user || !user.username) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }

    const conn = await pool.getConnection();
    const rows = await conn.query("SELECT liked_by FROM posts WHERE post_id = ? LIMIT 1", [postId]);
    const post = rows && rows[0];
    if (!post) {
      conn.release();
      return res.status(404).json({ success: false, message: "Post not found" });
    }

    let likedBy = [];
    try {
      likedBy = post.liked_by ? JSON.parse(post.liked_by) : [];
    } catch (e) {
      likedBy = [];
    }

    const username = user.username;
    const index = likedBy.indexOf(username);
    if (index >= 0) {
      likedBy.splice(index, 1);
    } else {
      likedBy.push(username);
    }

    await conn.query("UPDATE posts SET liked_by = ? WHERE post_id = ?", [JSON.stringify(likedBy), postId]);
    const updatedRows = await conn.query("SELECT * FROM posts WHERE post_id = ?", [postId]);
    conn.release();

    return res.json({ success: true, post: updatedRows[0] });
  } catch (err) {
    console.error("Toggle Like Error:", err);
    return res.status(500).json({ success: false, message: "Server Error" });
  }
};
