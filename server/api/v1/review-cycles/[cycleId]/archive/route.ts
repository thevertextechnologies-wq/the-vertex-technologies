import { archiveReviewCycle } from "../../../../../modules/pulse/cycles.js";
import { route } from "../../../../../http.js";

type RouteParams = {
    cycleId: string;
};

/** POST /api/v1/review-cycles/:cycleId/archive */
export const POST = route<RouteParams>(async ({ params, session }) => {
    return archiveReviewCycle(session, params.cycleId);
});