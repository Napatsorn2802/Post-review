import pool from "./config/db.js";
import bcrypt from "bcrypt";

export const initDb = async () => {
  const conn = await pool.getConnection();

  await conn.query(`
    CREATE TABLE IF NOT EXISTS users (
      id INT PRIMARY KEY AUTO_INCREMENT,
      username VARCHAR(100) NOT NULL UNIQUE,
      email VARCHAR(255) UNIQUE,
      password VARCHAR(255),
      profileImage LONGTEXT,
      provider VARCHAR(50) NOT NULL DEFAULT 'local',
      role ENUM('user', 'admin') NOT NULL DEFAULT 'user',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);

  await conn.query(`
    ALTER TABLE users
    ADD COLUMN IF NOT EXISTS profileImage LONGTEXT,
    ADD COLUMN IF NOT EXISTS provider VARCHAR(50) NOT NULL DEFAULT 'local',
    ADD COLUMN IF NOT EXISTS role ENUM('user', 'admin') NOT NULL DEFAULT 'user';
  `);

  await conn.query(`
    ALTER TABLE users
    MODIFY role ENUM('user', 'admin') NOT NULL DEFAULT 'user';
  `);

  const adminRoleRows = await conn.query("SELECT COUNT(*) AS count FROM users WHERE role = 'admin'");
  const adminCount = Array.isArray(adminRoleRows) ? adminRoleRows[0]?.count : adminRoleRows.count;

  if (!adminCount || Number(adminCount) === 0) {
    const adminUsername = process.env.ADMIN_USERNAME || "admin";
    const adminPassword = process.env.ADMIN_PASSWORD || "admin123";
    const existingAdmin = await conn.query("SELECT id FROM users WHERE username = ?", [adminUsername]);

    if (!existingAdmin || existingAdmin.length === 0) {
      const hashedPassword = await bcrypt.hash(adminPassword, 10);
      await conn.query(
        `INSERT INTO users (username, email, password, provider, role) VALUES (?, ?, ?, 'local', 'admin')`,
        [adminUsername, null, hashedPassword]
      );
      console.log(`Default admin created: ${adminUsername} / ${adminPassword}`);
    }
  }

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
    ADD COLUMN IF NOT EXISTS profileImage LONGTEXT,
    ADD COLUMN IF NOT EXISTS images LONGTEXT,
    ADD COLUMN IF NOT EXISTS liked_by LONGTEXT NOT NULL DEFAULT '[]';
  `);

  conn.release();
};
