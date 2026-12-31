import express from "express";
import { rateLimit, ipKeyGenerator } from "express-rate-limit";
import {
  forgotPassword,
  login,
  refreshSession,
  resetPassword,
  validateAccessToken,
} from "../controller/user.controller";

const router = express.Router();

const forgotPasswordIpLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: "Too many password reset requests. Please try again later." },
});

const forgotPasswordEmailLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: (req) => {
    const email = typeof req.body?.email === "string" ? req.body.email.trim().toLowerCase() : "";
    return email || ipKeyGenerator(req.ip ?? "");
  },
  message: { message: "Too many password reset requests for this email. Please try again later." },
});

const resetPasswordLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: "Too many password reset attempts. Please try again later." },
});

router.route("/login").post(login);

router.route("/refresh_session").get(refreshSession);

router.route("/validate_token").post(validateAccessToken);

router
  .route("/forgot_password")
  .post(forgotPasswordIpLimiter, forgotPasswordEmailLimiter, forgotPassword);

router.route("/reset_password").post(resetPasswordLimiter, resetPassword);

export default router;
