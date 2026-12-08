import bcrypt from "bcryptjs";
import { z } from "zod";
import { connectDb } from "@/lib/db";
import { jsonError, jsonOk, parseJsonBody, requireAdminSession } from "@/lib/api";
import { rateLimit } from "@/lib/rate-limit";
import { AdminUser } from "@/models";

const schema = z.object({
  currentPassword: z.string().min(1),
  newPassword: z.string().min(12, "Use at least 12 characters").max(128).optional(),
  newEmail: z.string().trim().toLowerCase().email().optional(),
});

/** Change the logged-in admin's password and/or login email. Always requires the current password. */
export async function PUT(request: Request) {
  const auth = await requireAdminSession();
  if ("response" in auth) return auth.response;

  const limited = rateLimit(`account:${auth.session.user.id}`, 5, 15 * 60_000);
  if (!limited.allowed) return jsonError("Too many attempts. Try again in a few minutes.", 429);

  const parsed = await parseJsonBody(request, schema);
  if ("response" in parsed) return parsed.response;
  const { currentPassword, newPassword, newEmail } = parsed.data;
  if (!newPassword && !newEmail) return jsonError("Nothing to change", 400);

  await connectDb();
  const user = await AdminUser.findById(auth.session.user.id);
  if (!user) return jsonError("Account not found", 404);

  if (!(await bcrypt.compare(currentPassword, user.passwordHash))) {
    return jsonError("Current password is incorrect", 400);
  }
  if (newPassword) {
    if (newPassword === currentPassword) {
      return jsonError("New password must be different from the current one", 400);
    }
    user.passwordHash = await bcrypt.hash(newPassword, 12);
  }
  if (newEmail && newEmail !== user.email) {
    if (await AdminUser.exists({ email: newEmail, _id: { $ne: user._id } })) {
      return jsonError("That email is already in use", 400);
    }
    user.email = newEmail;
  }
  await user.save();

  return jsonOk({ success: true, emailChanged: Boolean(newEmail), passwordChanged: Boolean(newPassword) });
}
