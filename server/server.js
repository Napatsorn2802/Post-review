import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import pool from "./config/db.js";
import authRoutes from "./routes/auth.js";

dotenv.config();

const app = express();

// 🌟 ย้ายมาไว้ข้างบนสุดเพื่อให้จัดการข้อมูล Request ก่อนส่งเข้า Routes
app.use(cors());
app.use(express.json()); // แปลง JSON body 
app.use(express.urlencoded({ extended: true })); // เผื่อการส่งข้อมูลแบบ form-url encoded

// เรียกใช้เส้นทางดาวน์โหลด/จัดการสิทธิ์ระบบตรวจสอบผู้ใช้
app.use("/api/auth", authRoutes);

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

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});