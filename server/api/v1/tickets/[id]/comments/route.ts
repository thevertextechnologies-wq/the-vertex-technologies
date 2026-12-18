import { route } from "../../../../../http.js";
import { addComment, commentInput } from "../../../../../modules/tickets/service.js";

/** POST: add a comment to a ticket the user can see. */
export const POST = route<{ id: string }>(async ({ req, session, params }) =>
  addComment(session, params.id, commentInput.parse(await req.json())),
);
