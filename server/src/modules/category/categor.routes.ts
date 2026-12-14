import { Router } from "express";
import { categoryValidator } from "./category.validator";
import { createCategoryController } from "./category.controller";
import { adminOnly } from "../../middlewares/auth.middleware";

const router = Router();

router.post("/create", categoryValidator, adminOnly, createCategoryController);
export default router;
