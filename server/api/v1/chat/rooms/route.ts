import { ApiError, route } from "../../../../http.js";
import { checkRateLimit } from "../../../../auth/rate-limit.js";
import { listRooms, openRoom, openRoomInput } from "../../../../modules/chat/service.js";

/** GET: the user's conversations. POST: open a direct chat or start a group. */
export const GET = route(async ({ session }) => listRooms(session));

export const POST = route(async ({ req, session }) => {
  const limit = await checkRateLimit(`chat:open:${session.companyId}:${session.userId}`, 30, 10 * 60_000);
  if (!limit.allowed) throw new ApiError(429, "Too many new chats, please wait a moment");
  return openRoom(session, openRoomInput.parse(await req.json()));
});
