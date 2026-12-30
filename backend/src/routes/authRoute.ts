import express from "express";
import {
  forgotPassword,
  login,
  refreshSession,
  validateAccessToken,
} from "../controller/user.controller";

const router = express.Router();

router.route("/login").post(login);

router.route("/refresh_session").get(refreshSession);

router.route("/validate_token").post(validateAccessToken);

router.route("/forgot_password").post(forgotPassword);

export default router;
