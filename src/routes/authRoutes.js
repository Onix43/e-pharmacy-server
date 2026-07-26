import { Router } from "express";
import {
  loginController,
  logoutController,
  refreshTokenController,
  registerController,
  userInfoController,
} from "../controllers/authController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = Router();

// Public routes
router.post("/register", registerController);
router.post("/login", loginController);

//Private routes
router.get("/refresh", authMiddleware, refreshTokenController);
router.get("/logout", authMiddleware, logoutController);
router.get("/user-info", authMiddleware, userInfoController);

export default router;
