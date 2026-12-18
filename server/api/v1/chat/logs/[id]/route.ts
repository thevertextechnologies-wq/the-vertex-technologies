import { route } from "../../../../../http.js";
import { readRoomAsOwner } from "../../../../../modules/chat/service.js";

/** GET: one conversation, read-only, for the owner. Each read is audited. */
export const GET = route<{ id: string }>(async ({ session, params }) => readRoomAsOwner(session, params.id), { minRole: "OWNER" });
