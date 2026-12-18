import { route } from "../../../../http.js";
import { createCard, createCardInput } from "../../../../modules/tasks/service.js";

/** POST: add a card to a board the user is a member of. */
export const POST = route(async ({ req, session }) => createCard(session, createCardInput.parse(await req.json())));
