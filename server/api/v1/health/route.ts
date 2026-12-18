import { connection } from "../../../next-shim.js";
import { db } from "../../../db.js";

/** GET /api/v1/health — liveness + database check (used by uptime monitors and the mobile app). */
export async function GET() {
  await connection(); // always run at request time
  try {
    await db.$queryRaw`SELECT 1`;
    return Response.json({ ok: true, service: "vertex-workspace-api", version: "v1", database: "up" });
  } catch {
    return Response.json({ ok: false, service: "vertex-workspace-api", version: "v1", database: "down" }, { status: 503 });
  }
}
