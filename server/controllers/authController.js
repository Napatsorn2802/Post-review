import pool from "../config/db.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

// ================= Register =================
export const register = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({
        success: false,
        message: "กรุณากรอก Username และ Password",
      });
    }

    const conn = await pool.getConnection();

    const [usernameCheck] = await conn.query(
      "SELECT id FROM users WHERE username = ?",
      [username]
    );

    if (usernameCheck.length > 0) {
      conn.release();
      return res.status(400).json({
        success: false,
        message: "Username นี้ถูกใช้งานแล้ว",
      });
    }

    if (email) {
      const [emailCheck] = await conn.query(
        "SELECT id FROM users WHERE email = ?",
        [email]
      );

      if (emailCheck.length > 0) {
        conn.release();
        return res.status(400).json({
          success: false,
          message: "Email นี้ถูกใช้งานแล้ว",
        });
      }
    }

    const hashPassword = await bcrypt.hash(password, 10);

    await conn.query(
      `INSERT INTO users(username, email, password) VALUES(?, ?, ?)`,
      [username, email || null, hashPassword]
    );

    conn.release();

    res.json({
      success: true,
      message: "สมัครสมาชิกสำเร็จ",
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// ================= Login =================
export const login = async (req, res) => {
  try {
    console.log("===== LOGIN =====");
    const { username, password } = req.body; 

    if (!username || !password) {
      return res.status(400).json({
        success: false,
        message: "กรุณากรอกข้อมูลให้ครบถ้วน",
      });
    }

    const conn = await pool.getConnection();

    const [rows] = await conn.query(
      "SELECT * FROM users WHERE username = ? OR email = ?",
      [username, username]
    );

    if (!rows || rows.length === 0) {
      conn.release();
      return res.status(400).json({
        success: false,
        message: "ไม่พบบัญชีผู้ใช้",
      });
    }

    const user = Array.isArray(rows) ? rows[0] : rows;

    const match = await bcrypt.compare(password, user.password);

    if (!match) {
      conn.release();
      return res.status(400).json({
        success: false,
        message: "รหัสผ่านไม่ถูกต้อง",
      });
    }

    const token = jwt.sign(
      { id: user.id, username: user.username },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    conn.release();

    res.json({
      success: true,
      message: "เข้าสู่ระบบสำเร็จ",
      token,
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        profileImage: user.profileImage,
        provider: user.provider,
      },
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// ================= Google Login =================
export const googleLogin = async (req, res) => {
  try {
    const { token } = req.body;

    if (!token) {
      return res.status(400).json({ success: false, message: "ไม่พบ Token" });
    }

    const googleResponse = await fetch(`https://www.googleapis.com/oauth2/v3/userinfo?access_token=${token}`);
    const googleUser = await googleResponse.json();

    if (!googleUser.email) {
      return res.status(400).json({ success: false, message: "โทเค็นไม่ถูกต้อง" });
    }

    const email = googleUser.email;
    const defaultUsername = googleUser.name ? googleUser.name.replace(/\s+/g, '').toLowerCase() : email.split('@')[0];
    const profileImage = googleUser.picture || null;

    const conn = await pool.getConnection();

    const [rows] = await conn.query("SELECT * FROM users WHERE email = ?", [email]);
    
    let user;

    if (rows.length === 0) {
      const randomPassword = await bcrypt.hash(Math.random().toString(36), 10);
      
      const [userCheck] = await conn.query("SELECT id FROM users WHERE username = ?", [defaultUsername]);
      const finalUsername = userCheck.length > 0 ? `${defaultUsername}${Math.floor(Math.random() * 1000)}` : defaultUsername;

      await conn.query(
        `INSERT INTO users (username, email, password, profileImage, provider) VALUES (?, ?, ?, ?, 'google')`,
        [finalUsername, email, randomPassword, profileImage]
      );

      const [newUserRows] = await conn.query("SELECT * FROM users WHERE email = ?", [email]);
      user = newUserRows[0];
    } else {
      user = rows[0];
      if (!user.profileImage && profileImage) {
        await conn.query("UPDATE users SET profileImage = ? WHERE id = ?", [profileImage, user.id]);
        user.profileImage = profileImage;
      }
    }

    const jwtToken = jwt.sign(
      { id: user.id, username: user.username },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    conn.release();

    return res.json({
      success: true,
      message: "เข้าสู่ระบบด้วย Google สำเร็จ",
      token: jwtToken,
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        profileImage: user.profileImage,
        provider: user.provider,
      },
    });

  } catch (error) {
    console.error("Google Auth Error:", error);
    return res.status(500).json({ success: false, message: "Server Error" });
  }
};