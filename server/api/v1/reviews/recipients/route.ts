import { listReviewRecipients } from "../../../../modules/pulse/service.js";
import { route } from "../../../../http.js";

/** GET /api/v1/reviews/recipients — eligible feedback recipients. */
export const GET = route(async ({ session }) =>
    listReviewRecipients(session)
);