import { Router } from "express";
import { getMe, login, logout   } from "./auth.controller";
import { protect } from "../../middlewares/auth.middleware";
import { loginValidator } from "./auth.validator";

const router = Router();

router.post("/login", loginValidator, login);   
router.get("/me", protect, getMe);
router.post("/logout", protect, logout);

export default router;
