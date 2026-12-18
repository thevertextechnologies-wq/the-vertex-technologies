import { ApiError, route } from "../../../http.js";
import { checkRateLimit } from "../../../auth/rate-limit.js";
import { createTicket, createTicketInput, listTickets } from "../../../modules/tickets/service.js";

/** GET: tickets this user can see. POST: raise a ticket (anyone). */
export const GET = route(async ({ session }) => listTickets(session));

export const POST = route(async ({ req, session }) => {
  const limit = await checkRateLimit(`tickets:create:${session.companyId}:${session.userId}`, 30, 10 * 60_000);
  if (!limit.allowed) throw new ApiError(429, "Too many tickets, please wait a moment");
  return createTicket(session, createTicketInput.parse(await req.json()));
});
