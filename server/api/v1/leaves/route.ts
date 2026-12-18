import { route } from "../../../http.js";
import { listLeaveRequests } from "../../../modules/people/leave-service.js";

export const GET = route(async ({ session }) =>
    listLeaveRequests(
        session.companyId,
        session.role,
        session.userId,
        session.employeeId ?? undefined,
    ),
);