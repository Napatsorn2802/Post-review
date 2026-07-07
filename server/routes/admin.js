import express from "express";
import { authMiddleware, adminMiddleware } from "../middleware/authMiddleware.js";
import { getAdminData, deletePost, updateUserRole, deleteUser } from "../controllers/adminController.js";

const router = express.Router();

router.use(authMiddleware, adminMiddleware);

router.get("/", getAdminData);
router.delete("/posts/:id", deletePost);
router.put("/users/:id/role", updateUserRole);
router.delete("/users/:id", deleteUser);

export default router;
