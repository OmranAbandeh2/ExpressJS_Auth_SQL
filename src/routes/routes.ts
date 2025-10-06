import express from "express";
import { signupController } from "../controllers/signup";
import { signinController } from "../controllers/signin";
import { authenticate } from "../middlewares/authenticate";
import { getUserController } from "../controllers/users";
import { validateBody } from "../middlewares/validation";
import { loginSchema, signupSchema } from "../schemas/userSchema";

export const router = express.Router();

router.post("/signin", validateBody(loginSchema), signinController);
router.post("/signup", validateBody(signupSchema), signupController);

router.get("/user", authenticate, getUserController);
