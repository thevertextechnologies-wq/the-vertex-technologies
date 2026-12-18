
import { route } from "../../../../http.js";
import {
    branchInput,
    createBranch,
    listBranches,
} from "../../../../modules/settings/branches.js";

export const GET = route(
    async ({ session }) => listBranches(session.companyId),
    // { minRole: "ADMIN" },
);

export const POST = route(
    async ({ req, session }) => {
        const input = branchInput.parse(await req.json());

        return createBranch(session.companyId, input);
    },
    { minRole: "ADMIN" },
);
