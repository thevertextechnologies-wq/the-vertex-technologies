import { route } from "../../../../http.js";
import { executeOraAction, oraActionInput } from "../../../../modules/ai/actions.js";

/** Vertex AI confirmed action — POST /api/v1/ai/actions { type, params, token } (manager+, signed by Vertex AI) */
export const POST = route(
  async ({ req, session }) => executeOraAction(session, oraActionInput.parse(await req.json())),
  { minRole: "MANAGER" },
);
