import express from "express";
import { createPost, getPosts } from "../controllers/postController.js";
import { toggleLike } from "../controllers/postController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", getPosts);
router.post("/", authMiddleware, createPost);
router.put("/:id/like", authMiddleware, toggleLike);

export default router;
