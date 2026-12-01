import { Router } from "express";
import { getMe, login } from "../controllers/auth.controller";
import { protect } from "../middlewares/auth.middleware";

const router = Router();

router.post("/login", login);
router.get("/me", protect, getMe);

export default router;
