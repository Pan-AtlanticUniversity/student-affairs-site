import mongoose, { Document } from "mongoose";
import bcryptjs from "bcryptjs";
import jwt from "jsonwebtoken";

interface IUser extends Document {
  fullname: string;
  email: string;
  password: string;
  tokenVersion: number;
  passwordResetTokenHash: string | null;
  passwordResetExpiresAt: Date | null;
  getToken: () => { accessToken: string; refreshToken: string };
  comparePassword: (password: string) => Promise<boolean>;
}

const userSchema = new mongoose.Schema({
  fullname: {
    type: String,
    required: [true, "Please provide a name"],
    minlength: 3,
  },
  email: {
    type: String,
    required: [true, "Please provide email address"],
    match: [
      /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
      "Please provide a valid email",
    ],
    unique: true,
  },
  password: {
    type: String,
    required: [true, "Please provide password"],
    minlength: 8,
  },
  tokenVersion: {
    type: Number,
    default: 0,
  },
  passwordResetTokenHash: {
    type: String,
    default: null,
  },
  passwordResetExpiresAt: {
    type: Date,
    default: null,
  },
});

userSchema.methods.getToken = function () {
  const payload = {
    userId: this._id.toString(),
    name: this.fullname.split(" ")[0],
    tokenVersion: this.tokenVersion ?? 0,
  };

  const accessToken = `Bearer ${jwt.sign(
    payload,
    process.env.ACCESS_SECRET as string,
    { expiresIn: "48h" }
  )}`;

  const refreshToken = `Bearer ${jwt.sign(
    payload,
    process.env.REFRESH_SECRET as string,
    { expiresIn: "7d" }
  )}`;
  return { accessToken, refreshToken };
};

userSchema.methods.comparePassword = async function (password: string) {
  const isMatched = await bcryptjs.compare(password, this.password);
  return isMatched;
};

userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;
  this.password = await bcryptjs.hash(this.password, 10);
});

const User = mongoose.model<IUser>("User", userSchema);

export default User;
