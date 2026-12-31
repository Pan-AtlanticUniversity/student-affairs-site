import readline from "readline";
import { Writable } from "stream";
import dotenv from "dotenv";
import mongoose from "mongoose";
import { User } from "../model";

dotenv.config();

const readInteractive = async (): Promise<{
  fullname: string;
  email: string;
  password: string;
}> => {
  let muted = false;
  const mutableStdout = new Writable({
    write(chunk, encoding, callback) {
      if (!muted) {
        process.stdout.write(chunk, encoding);
      }
      callback();
    },
  });

  const rl = readline.createInterface({
    input: process.stdin,
    output: mutableStdout,
    terminal: true,
  });

  const ask = (q: string): Promise<string> =>
    new Promise((resolve) => rl.question(q, resolve));

  try {
    const fullname = (await ask("Full name: ")).trim();
    const email = (await ask("Email: ")).trim();
    muted = true;
    process.stdout.write("Password (min 8 chars): ");
    const password = await ask("");
    muted = false;
    process.stdout.write("\n");
    return { fullname, email, password };
  } finally {
    rl.close();
  }
};

const readPiped = async (): Promise<{
  fullname: string;
  email: string;
  password: string;
}> => {
  const rl = readline.createInterface({
    input: process.stdin,
    crlfDelay: Infinity,
  });

  const lines: string[] = [];
  for await (const line of rl) {
    lines.push(line);
    if (lines.length >= 3) break;
  }
  rl.close();

  return {
    fullname: (lines[0] || "").trim(),
    email: (lines[1] || "").trim(),
    password: lines[2] || "",
  };
};

const run = async () => {
  if (process.argv.length > 2) {
    console.error(
      "Do not pass credentials as command-line arguments. Run without arguments to be prompted."
    );
    process.exit(1);
  }

  const mongoUri = process.env.MONGO_URI;
  if (!mongoUri) {
    throw new Error("MONGO_URI is not set");
  }

  const { fullname, email, password } = process.stdin.isTTY
    ? await readInteractive()
    : await readPiped();

  if (!fullname || !email || !password) {
    throw new Error("Full name, email, and password are required");
  }

  await mongoose.connect(mongoUri);
  const existing = await User.findOne({ email });
  if (existing) {
    throw new Error(`User already exists for ${email}`);
  }

  const created = await User.create({ fullname, email, password });
  console.log(`Created staff account: ${created.email} (${created.fullname})`);
};

run()
  .catch((err) => {
    console.error(
      "Failed to create staff account:",
      err instanceof Error ? err.message : err
    );
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
