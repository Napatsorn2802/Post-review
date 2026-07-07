import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import pool from "./config/db.js";
import authRoutes from "./routes/auth.js";
import postRoutes from "./routes/posts.js";
import adminRoutes from "./routes/admin.js";
import { initDb } from "./initDb.js";

dotenv.config();

const app = express();

// 🌟 ย้ายมาไว้ข้างบนสุดเพื่อให้จัดการข้อมูล Request ก่อนส่งเข้า Routes
app.use(cors());
app.use(express.json({ limit: "200mb" })); // แปลง JSON body พร้อมรองรับภาพ Base64 ขนาดใหญ่
app.use(express.urlencoded({ extended: true, limit: "200mb" })); // เผื่อการส่งข้อมูลแบบ form-url encoded

// เรียกใช้เส้นทางดาวน์โหลด/จัดการสิทธิ์ระบบตรวจสอบผู้ใช้
app.use("/api/auth", authRoutes);
app.use("/api/posts", postRoutes);
app.use("/api/admin", adminRoutes);

// ทดสอบ DB
app.get("/", async (req, res) => {
  try {
    const conn = await pool.getConnection();
    await conn.query("SELECT 1");
    conn.release();
    res.json({
      message: "MariaDB Connected!"
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({
      message: "Database Error"
    });
  }
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await initDb();
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (err) {
    console.error("Failed to initialize database:", err);
    process.exit(1);
  }
};

startServer();