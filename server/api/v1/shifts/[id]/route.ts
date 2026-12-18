
import { route } from "../../../../http.js";
import {
    assignShift,
    assignShiftInput,
} from "../../../../modules/shifts/service.js";

/** PATCH /api/v1/shifts/:id — assign an employee to an open shift */
export const PATCH = route(
    async ({ req, params, session }) => {
        const { id } = params;

        const body = assignShiftInput.parse(await req.json());

        return assignShift(
            session.companyId,
            session.userId,
            session.role,
            id,
            body.employeeId,
        );
    },
    { minRole: "MANAGER" },
);
