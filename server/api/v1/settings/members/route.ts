
import { route } from "../../../../http.js";
import { listCompanyMembers } from "../../../../modules/settings/members.js";

export const GET = route(
    async ({ session }) => listCompanyMembers(session.companyId),
    { minRole: "ADMIN" },
);
