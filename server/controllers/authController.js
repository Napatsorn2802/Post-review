import pool from "../config/db.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const sanitizeUser = (user) => ({
  id: user.id || user.Id,
  username: user.username || user.Username,
  email: user.email || user.Email || null,
  profileImage: user.profileImage || user.profileimage || user.ProfileImage || null,
  provider: user.provider || user.Provider || 'local',
  role:
    user.role ||
    user.Role ||
    user.ROLE ||
    user.role_type ||
    user.roleType ||
    'user',
});

// ================= Register =================
export const register = async (req, res) => {
  try {
    // ตรวจสอบว่ามีข้อมูลส่งมาจากหน้าบ้านจริงไหม
    if (!req.body) {
      return res.status(400).json({
        success: false,
        message: "ไม่พบข้อมูลที่ส่งมาจากแบบฟอร์ม",
      });
    }

    const { username, email, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({
        success: false,
        message: "กรุณากรอก Username และ Password",
      });
    }

    const conn = await pool.getConnection();

    // เช็ก Username ซ้ำ
    const usernameRows = await conn.query(
      "SELECT id FROM users WHERE username = ?",
      [username]
    );

    if (usernameRows && usernameRows.length > 0) {
      conn.release();
      return res.status(400).json({
        success: false,
        message: "Username นี้ถูกใช้งานแล้ว",
      });
    }

    // เช็ก Email ซ้ำ (กรณีกรอกอีเมลมา)
    if (email && email.trim() !== "") {
      const emailRows = await conn.query(
        "SELECT id FROM users WHERE email = ?",
        [email]
      );

      if (emailRows && emailRows.length > 0) {
        conn.release();
        return res.status(400).json({
          success: false,
          message: "Email นี้ถูกใช้งานแล้ว",
        });
      }
    }

    // เข้ารหัส Password
    const hashPassword = await bcrypt.hash(password, 10);

    // บันทึกลงฐานข้อมูลอย่างปลอดภัย
    await conn.query(
      `INSERT INTO users(username, email, password, provider, role) VALUES(?, ?, ?, 'local', 'user')`,
      [username, email && email.trim() !== "" ? email : null, hashPassword]
    );

    // ดึงข้อมูลผู้ใช้ที่เพิ่งสร้างขึ้นมาเพื่อสร้าง Token และคืนค่าให้ Client (อำนวยความสะดวกให้ auto-login)
    const newUserRows = await conn.query("SELECT * FROM users WHERE username = ? LIMIT 1", [username]);
    const newUser = newUserRows && newUserRows[0] ? newUserRows[0] : null;

    // สร้าง Token ให้ถ้ามีผู้ใช้ถูกสร้างจริง
    let token = null;
    if (newUser) {
      token = jwt.sign(
        { id: newUser.id, username: newUser.username, role: newUser.role || 'user' },
        process.env.JWT_SECRET,
        { expiresIn: "7d" }
      );
    }

    conn.release();

    return res.json({
      success: true,
      message: "สมัครสมาชิกสำเร็จ",
      token,
      user: sanitizeUser(newUser),
    });

  } catch (err) {
    console.error("Register Error:", err);
    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// ================= Login =================
// ================= Login (เวอร์ชันยืดหยุ่นและปลอดภัยสูงใน authController.js) =================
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

    // ดึงค่า rows ออกมาจากการ query
    const rows = await conn.query(
      "SELECT * FROM users WHERE username = ? OR email = ?",
      [username, username]
    );

    // เช็กว่ามีผลลัพธ์ส่งกลับมาจริงไหม และ Array ไม่ว่าง
    if (!rows || rows.length === 0) {
      conn.release();
      return res.status(400).json({
        success: false,
        message: "ไม่พบบัญชีผู้ใช้",
      });
    }

    const user = rows[0]; 
    
    // 🌟 ดักพ่นเพื่อดูโครงสร้างจริงใน Terminal หลังบ้านว่า MySQL คืนค่า Password คีย์ตัวใหญ่หรือเล็กมากันแน่
    console.log("ข้อมูลที่ดึงจาก DB ได้:", user);

    // 🛠️ ปรับการเช็กแบบยืดหยุ่น (รองรับ password ตัวเล็ก หรือ Password ตัวใหญ่ หรือกรณีรหัสผ่านเป็นค่าว่าง)
    const dbPassword = user.password || user.Password;

    if (!user || !dbPassword) {
      conn.release();
      return res.status(400).json({
        success: false,
        message: "ข้อมูลผู้ใช้ในระบบไม่สมบูรณ์ หรือโครงสร้างตารางรหัสผ่านผิดพลาด",
      });
    }

    // ทำการตรวจสอบเทียบรหัสผ่าน
    const match = await bcrypt.compare(password, dbPassword);

    if (!match) {
      conn.release();
      return res.status(400).json({
        success: false,
        message: "รหัสผ่านไม่ถูกต้อง",
      });
    }

    // สร้าง Token
    const token = jwt.sign(
      {
        id: user.id || user.Id,
        username: user.username || user.Username,
        role:
          user.role ||
          user.Role ||
          user.ROLE ||
          user.role_type ||
          user.roleType ||
          'user',
      },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    conn.release();

    // 🛠️ คืนค่ากลับโดยเช็กเผื่อคีย์ตัวเล็ก-ตัวใหญ่ทั้งหมด เพื่อไม่ให้หน้าบ้านแครช
    return res.json({
      success: true,
      message: "เข้าสู่ระบบสำเร็จ",
      token,
      user: sanitizeUser(user),
    });

  } catch (err) {
    console.error("Login Error:", err);
    return res.status(500).json({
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

    const rows = await conn.query("SELECT * FROM users WHERE email = ?", [email]);
    
    let user;

    if (rows.length === 0) {
      const randomPassword = await bcrypt.hash(Math.random().toString(36), 10);
      
      const userCheck = await conn.query("SELECT id FROM users WHERE username = ?", [defaultUsername]);
      const finalUsername = userCheck.length > 0 ? `${defaultUsername}${Math.floor(Math.random() * 1000)}` : defaultUsername;

      await conn.query(
        `INSERT INTO users (username, email, password, profileImage, provider, role) VALUES (?, ?, ?, ?, 'google', 'user')`,
        [finalUsername, email, randomPassword, profileImage]
      );

      // 🛠️ แก้ไขจุดเจ้าปัญหา: ดึงออกแบบไม่ซ้อนปีกกา เพื่อหลีกเลี่ยงค่า undefined
      const newUserRows = await conn.query("SELECT * FROM users WHERE email = ?", [email]);
      user = newUserRows[0];
    } else {
      user = rows[0];
      if (!user.profileImage && profileImage) {
        await conn.query("UPDATE users SET profileImage = ? WHERE id = ?", [profileImage, user.id]);
        user.profileImage = profileImage;
      }
    }

    const jwtToken = jwt.sign(
      {
        id: user.id,
        username: user.username,
        role:
          user.role ||
          user.Role ||
          user.ROLE ||
          user.role_type ||
          user.roleType ||
          'user',
      },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    conn.release();

    return res.json({
      success: true,
      message: "เข้าสู่ระบบด้วย Google สำเร็จ",
      token: jwtToken,
      user: sanitizeUser(user),
    });

  } catch (error) {
    console.error("Google Auth Error:", error);
    return res.status(500).json({ success: false, message: "Server Error" });
  }
};