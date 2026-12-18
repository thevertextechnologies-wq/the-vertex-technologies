
import { route } from "../../../../http.js";
import {
    employeeUpdateInput,
    updateEmployee,
} from "../../../../modules/people/service.js";

export const PATCH = route<{ id: string }>(
    async ({ req, session, params }) => {
        const input = employeeUpdateInput.parse(await req.json());

        return updateEmployee(
            session.companyId,
            session.userId,
            session.role,
            params.id,
            input,
        );
    },
    { minRole: "MANAGER" },
);
