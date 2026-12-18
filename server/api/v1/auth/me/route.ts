import { route } from "../../../../http.js";

/** GET /api/v1/auth/me — the signed-in user (web cookie or mobile Bearer token). */
export const GET = route(async ({ session }) => session);
