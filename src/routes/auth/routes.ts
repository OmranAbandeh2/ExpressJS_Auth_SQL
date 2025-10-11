import express from "express";
import { signupController } from "../../controllers/auth/signup";
import { signinController } from "../../controllers/auth/signin";
import { authenticate } from "../../middlewares/authenticate";
import { validateBody } from "../../middlewares/validation";
import { loginSchema, signupSchema } from "../../schemas/userSchema";

export const router = express.Router();

router.post("/signin", validateBody(loginSchema), signinController);

router.post("/signup", validateBody(signupSchema), signupController);
