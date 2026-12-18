
import { route } from "../../../../../http.js";
import {
    updateBranch,
    updateBranchInput,
} from "../../../../../modules/settings/branches.js";

/** PATCH /api/v1/settings/branches/:id — update a company branch */
export const PATCH = route(
    async ({ req, params, session }) => {
        const { id } = params;
        const body = updateBranchInput.parse(await req.json());

        return updateBranch(session.companyId, id, body);
    },
    { minRole: "ADMIN" },
);
