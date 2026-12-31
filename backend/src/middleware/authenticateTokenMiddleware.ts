import "express-async-errors";
import jwt, { JwtPayload } from "jsonwebtoken";
import { UnauthenticatedError } from "../errors";
import { NextFunction, Request, Response } from "express";
import { User } from "../model";

interface CustomRequest extends Request {
  user?: string | JwtPayload;
}

const authenticateTokenMiddleware = async (
  req: CustomRequest,
  res: Response,
  next: NextFunction
) => {
  const token = req.headers.authorization?.split(" ")[1] || "";

  if (!token) throw new UnauthenticatedError("No access token provided");

  let payload: string | JwtPayload;
  try {
    payload = jwt.verify(token, process.env.ACCESS_SECRET as string);
  } catch (err) {
    throw new UnauthenticatedError((err as Error).message);
  }

  if (typeof payload !== "string" && payload.userId) {
    const user = await User.findById(payload.userId).select("tokenVersion");
    if (!user || (user.tokenVersion ?? 0) !== (payload.tokenVersion ?? 0)) {
      throw new UnauthenticatedError("Session invalidated. Please log in again.");
    }
  }

  req.user = payload;
  next();
};

export default authenticateTokenMiddleware;
