import { Router } from "express";
import { categoryValidator } from "./category.validator";
import { createCategoryController } from "./category.controller";

const router = Router();

router.post("/create", categoryValidator, createCategoryController);
export default router;
