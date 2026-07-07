import pool from "./config/db.js";

export const initDb = async () => {
  const conn = await pool.getConnection();

  await conn.query(`
    CREATE TABLE IF NOT EXISTS posts (
      post_id INT PRIMARY KEY AUTO_INCREMENT,
      user_id INT NOT NULL,
      username VARCHAR(100) NOT NULL,
      profileImage LONGTEXT,
      title TEXT NOT NULL,
      category VARCHAR(50) NOT NULL,
      location VARCHAR(255) NOT NULL,
      review_text TEXT NOT NULL,
      images LONGTEXT NOT NULL,
      rating DECIMAL(3,1) NOT NULL,
      liked_by LONGTEXT NOT NULL DEFAULT '[]',
      ai_overall DECIMAL(3,1),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);

  await conn.query(`
    ALTER TABLE posts
    MODIFY COLUMN profileImage LONGTEXT,
    MODIFY COLUMN images LONGTEXT,
    MODIFY COLUMN liked_by LONGTEXT;
  `);

  conn.release();
};
