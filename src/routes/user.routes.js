import { Router } from "express";
import {
    getUsers,
    getUserById,
    createUser,
    login,
    updateUser,
    deleteUser,
} from "../controllers/users.controller.js";
import { verifyToken } from "../middlewares/auth.middleware.js";
import { requireAdmin } from "../middlewares/admin.middleware.js";
import { upload } from "../middlewares/upload.middleware.js";

const router = Router();

router.get("/", verifyToken, requireAdmin, getUsers);
router.get("/:id", verifyToken, getUserById);
router.post("/", createUser);
router.post("/login", login);
router.put("/:id", verifyToken, upload.single("image"), updateUser);
router.delete("/:id", verifyToken, requireAdmin, deleteUser);

export default router;