import { Router } from "express";
import { createRequireAuth } from "../middleware/auth.js";
import { createProductController } from "../controllers/productController.js";
import {
  createUserSupabase,
  supabase,
} from "../config/supabase.js";

const router = Router();
const { getProducts, createProduct, deleteProduct } = createProductController();

router.use(createRequireAuth(supabase, createUserSupabase));
router.get("/", getProducts);
router.post("/", createProduct);
router.delete("/:id", deleteProduct);

export default router;