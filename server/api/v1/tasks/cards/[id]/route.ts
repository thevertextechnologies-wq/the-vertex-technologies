import { route } from "../../../../../http.js";
import { deleteCard, updateCard, updateCardInput } from "../../../../../modules/tasks/service.js";

/** PATCH: edit or move a card. DELETE: remove it. */
export const PATCH = route<{ id: string }>(async ({ req, session, params }) =>
  updateCard(session, params.id, updateCardInput.parse(await req.json())),
);

export const DELETE = route<{ id: string }>(async ({ session, params }) => deleteCard(session, params.id));
