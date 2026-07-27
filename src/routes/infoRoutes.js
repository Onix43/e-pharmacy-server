import { Router } from "express";
import {
  getNearestStoreController,
  getPharmaciesController,
  getProductByIdController,
  getProductsController,
  getReviewsController,
} from "../controllers/infoController.js";

const router = Router();

router.get("/stores/nearest", getNearestStoreController);
router.get("/customer-reviews", getReviewsController);
router.get("/stores", getPharmaciesController);
router.get("/products", getProductsController);
router.get("/products/:id", getProductByIdController);

export default router;
