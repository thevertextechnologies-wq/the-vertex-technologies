import { route } from "../../../http.js";
import { getNotifications } from "../../../modules/notifications/service.js";

/** GET /api/v1/notifications: the signed-in user's notifications, scoped by role. */
export const GET = route(async ({ session }) => ({ notifications: await getNotifications(session) }));
