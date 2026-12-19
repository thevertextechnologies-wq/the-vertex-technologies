import { changePassword, changePasswordSchema } from "../../../../auth/service.js";
import { checkRateLimit } from "../../../../auth/rate-limit.js";
import { ApiError, route } from "../../../../http.js";

/** POST /api/v1/auth/change-password { currentPassword, newPassword } — the signed-in user picks a new password. */
export const POST = route(async ({ req, session }) => {
  const limit = await checkRateLimit(`auth:change-password:${session.userId}`, 10, 15 * 60_000);
  if (!limit.allowed) {
    throw new ApiError(429, "Too many attempts. Please wait a few minutes and try again.");
  }

  const input = changePasswordSchema.parse(await req.json());
  return changePassword(session.userId, session.sessionId, input);
});
