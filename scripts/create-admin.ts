import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import { AdminUser } from "../models";

/**
 * Creates or updates ONLY the admin login (no other seed data is touched).
 * Usage: npm run admin:create   (reads ADMIN_EMAIL, ADMIN_PASSWORD, MONGODB_URI)
 */
async function main(): Promise<void> {
  const uri = process.env.MONGODB_URI;
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  if (!uri || !email || !password) {
    throw new Error("MONGODB_URI, ADMIN_EMAIL and ADMIN_PASSWORD are required.");
  }
  await mongoose.connect(uri);
  await AdminUser.findOneAndUpdate(
    { email },
    { email, passwordHash: await bcrypt.hash(password, 12), name: "Site Admin", role: "admin" },
    { upsert: true, returnDocument: "after", setDefaultsOnInsert: true },
  );
  console.log(`Admin ready: ${email}`);
}

main()
  .catch((e: unknown) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
