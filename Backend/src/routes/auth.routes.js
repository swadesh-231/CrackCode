import { Router } from "express";
import { registerValidator } from "../validators/user.validator";
import { validate } from "../middlewares/validate.middleware";

const router = Router();

router.post("/register", registerValidator, validate, register);
router.post("/login", login);
