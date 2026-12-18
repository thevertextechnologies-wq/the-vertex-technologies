
import { route } from "../../../../../http.js";
import {
    updateCompanyMemberRole,
    updateMemberRoleInput,
} from "../../../../../modules/settings/members.js";

export const PATCH = route(
    async ({ req, params, session }) => {
        const { id } = params;
        const body = updateMemberRoleInput.parse(await req.json());

        return updateCompanyMemberRole(
            session.companyId,
            session.userId,
            id,
            body.role,
        );
    },
    { minRole: "OWNER" },
);
