import type { IncomingMessage, ServerResponse } from "node:http";
import { handleNodeRequest } from "../server/node-adapter.js";

/**
 * Vercel function for the private workspace. vercel.json rewrites every
 * /api/v1/* and /api/cron/* request here; server/router.ts dispatches it.
 */
export default function handler(req: IncomingMessage, res: ServerResponse) {
  return handleNodeRequest(req, res);
}
