import readline from "readline";
import { Writable } from "stream";
import dotenv from "dotenv";
import mongoose from "mongoose";
import { User } from "../model";

dotenv.config();

const promptText = (rl: readline.Interface, question: string): Promise<string> =>
  new Promise((resolve) => rl.question(question, (answer) => resolve(answer.trim())));

const promptPassword = (question: string): Promise<string> =>
  new Promise((resolve) => {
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

    rl.question(question, (answer) => {
      muted = false;
      process.stdout.write("\n");
      rl.close();
      resolve(answer);
    });
    muted = true;
  });

const run = async () => {
  if (process.argv.length > 2) {
    console.error("Do not pass credentials as command-line arguments. Run without arguments to be prompted.");
    process.exit(1);
  }

  const mongoUri = process.env.MONGO_URI;
  if (!mongoUri) {
    throw new Error("MONGO_URI is not set");
  }

  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  const fullname = await promptText(rl, "Full name: ");
  const email = await promptText(rl, "Email: ");
  rl.close();

  const password = await promptPassword("Password (min 8 chars): ");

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
    console.error("Failed to create staff account:", err instanceof Error ? err.message : err);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
