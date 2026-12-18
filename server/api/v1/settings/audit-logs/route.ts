import { route } from "../../../../http.js";
import { listAuditLogs } from "../../../../modules/settings/audit-logs.js";

export const GET = route(
    async ({ session }) => listAuditLogs(session.companyId),
    { minRole: "ADMIN" },
);