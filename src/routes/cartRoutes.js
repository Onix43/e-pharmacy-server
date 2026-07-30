import { Router } from "express";
import { authMiddleware } from "../middleware/authMiddleware.js";
import {
  checkoutController,
  getCartController,
  updateCartController,
} from "../controllers/cartController.js";

const router = Router();

router.get("/", authMiddleware, getCartController);
router.put("/update", authMiddleware, updateCartController);
router.post("/checkout", authMiddleware, checkoutController);

export default router;
