import { updateGoal, updateGoalInput } from "../../../../modules/pulse/goals.js";
import { route } from "../../../../http.js";

/** PATCH /api/v1/goals/:id — update a goal. */
export const PATCH = route<{ id: string }>(
    async ({ req, session, params }) => {
        const input = updateGoalInput.parse(await req.json());
        return updateGoal(session, params.id, input);
    },
);