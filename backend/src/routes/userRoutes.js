import express from "express";
import { getProfile, updateProfile, getAllUsers, getUserById, updateUser } from "../controllers/userController.js";
import { protect } from "../middleware/authMiddleware.js";
import { isAdmin, isAdminOrHR } from "../middleware/roleMiddleware.js";

const router = express.Router();

router.get("/profile", protect, getProfile);
router.put("/profile", protect, updateProfile);
router.get("/", protect, isAdminOrHR, getAllUsers);
router.get("/:id", protect, isAdminOrHR, getUserById);
router.put("/:id", protect, isAdmin, updateUser);

export default router;
