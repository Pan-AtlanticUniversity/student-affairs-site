import crypto from "crypto";
import { Request, Response, NextFunction } from "express";
import { User } from "../model";
import { BadRequest } from "../errors";
import { StatusCodes } from "http-status-codes";
import { sendResetMail } from "../services/mail";
import jwt, { JwtPayload } from "jsonwebtoken";

const validateToken = (token: string, secret: string) => {
  try {
    const decoded = jwt.verify(token, secret) as JwtPayload; // Assert type to JwtPayload
    if (decoded && typeof decoded !== "string") {
      return decoded;
    }
  } catch (error) {
    throw new BadRequest("Error refreshing access token");
  }
};

export const login = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    const isMatch = await user?.comparePassword(password);

    if (!user || !isMatch) throw new BadRequest("Invalid username or password");

    const { accessToken, refreshToken } = user.getToken();

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7days
    });
    res.status(StatusCodes.OK).json({
      message: "Login successful",
      accessToken,
    });
  } catch (err) {
    next(err);
  }
};

export const refreshSession = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const refreshToken = req.cookies.refreshToken?.split(" ")[1] || "";
    if (!refreshToken) {
      throw new BadRequest("No session available. Please log in.");
    }

    const verify = validateToken(
      refreshToken,
      process.env.REFRESH_SECRET as string
    );
    if (!verify) {
      throw new BadRequest("Invalid session. Please log in.");
    }

    if (verify.userId) {
      const user = await User.findById(verify.userId).select("tokenVersion");
      if (!user || (user.tokenVersion ?? 0) !== (verify.tokenVersion ?? 0)) {
        throw new BadRequest("Session invalidated. Please log in.");
      }
    }

    const payload = {
      userId: verify.userId,
      name: verify.name,
      tokenVersion: verify.tokenVersion ?? 0,
    };

    const accessToken = jwt.sign(payload, process.env.ACCESS_SECRET as string, {
      expiresIn: "48h",
    });
    res.status(StatusCodes.OK).json({ accessToken: `Bearer ${accessToken}` });
  } catch (err) {
    // Pass errors to the error-handling middleware
    next(err);
  }
};

export const validateAccessToken = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const token = req.body.token || "";
    if (!token) {
      return res
        .status(StatusCodes.BAD_REQUEST)
        .json({ valid: false, message: "No token provided" });
    }

    const verify = jwt.verify(token, process.env.ACCESS_SECRET as string);
    if (!verify) {
      return res.status(StatusCodes.BAD_REQUEST).json({ valid: false });
    }

    // Return a response only if token is valid
    return res.status(StatusCodes.OK).json({ valid: true });
  } catch (err) {
    // Pass errors to the error-handling middleware
    next(err);
  }
};

const RESET_TOKEN_TTL_MS = 15 * 60 * 1000;
const GENERIC_FORGOT_PASSWORD_MESSAGE =
  "If an account with that email exists, a password reset link has been sent.";

const hashResetToken = (token: string) =>
  crypto.createHash("sha256").update(token).digest("hex");

export const forgotPassword = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const rawEmail = typeof req.body?.email === "string" ? req.body.email : "";
    const email = rawEmail.trim().toLowerCase();
    if (!email) {
      throw new BadRequest("Please provide an email address");
    }

    const user = await User.findOne({ email });
    if (user) {
      const rawToken = crypto.randomBytes(32).toString("hex");
      user.passwordResetTokenHash = hashResetToken(rawToken);
      user.passwordResetExpiresAt = new Date(Date.now() + RESET_TOKEN_TTL_MS);
      await user.save();

      const frontendUrl = (
        process.env.FRONTEND_URL || "https://studentaffairs.pau.edu.ng"
      ).replace(/\/+$/, "");
      const resetUrl = `${frontendUrl}/reset_password?token=${rawToken}`;

      try {
        await sendResetMail(user.email, resetUrl);
      } catch (mailError) {
        console.error("Failed to send password reset email:", mailError);
      }
    }

    res.status(StatusCodes.OK).json({ message: GENERIC_FORGOT_PASSWORD_MESSAGE });
  } catch (err) {
    next(err);
  }
};

export const resetPassword = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const token = typeof req.body?.token === "string" ? req.body.token.trim() : "";
    const password = typeof req.body?.password === "string" ? req.body.password : "";

    if (!token) {
      throw new BadRequest("Password reset token is required");
    }
    if (password.length < 8) {
      throw new BadRequest("Password must be at least 8 characters long");
    }

    const tokenHash = hashResetToken(token);
    const user = await User.findOneAndUpdate(
      {
        passwordResetTokenHash: tokenHash,
        passwordResetExpiresAt: { $gt: new Date() },
      },
      {
        $set: { passwordResetTokenHash: null, passwordResetExpiresAt: null },
        $inc: { tokenVersion: 1 },
      },
      { returnDocument: "after" }
    );

    if (!user) {
      throw new BadRequest("Invalid or expired password reset token");
    }

    user.password = password;
    await user.save();

    res.clearCookie("refreshToken", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
    });

    res
      .status(StatusCodes.OK)
      .json({ message: "Password has been reset successfully. Please log in." });
  } catch (err) {
    next(err);
  }
};
