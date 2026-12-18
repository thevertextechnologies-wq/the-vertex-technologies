import { route } from "../../../../../../http.js";
import {
    jobDescriptionActionInput,
    changeJobDescriptionStatus,
} from "../../../../../../modules/people/job-description-service.js";

export const PATCH = route<{ id: string }>(
    async ({ req, session, params }) => {
        const input = jobDescriptionActionInput.parse(await req.json());

        return changeJobDescriptionStatus(session, params.id, input.action);
    },
    { minRole: "MANAGER" },
);