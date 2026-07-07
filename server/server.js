import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import pool from "./config/db.js";
import authRoutes from "./routes/auth.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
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