import { route } from "../../../../http.js";
import { listAllRooms } from "../../../../modules/chat/service.js";

/** GET: every conversation in the company. Owner only (checked again in the service). */
export const GET = route(async ({ session }) => listAllRooms(session), { minRole: "OWNER" });
