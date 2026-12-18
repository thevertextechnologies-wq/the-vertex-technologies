
import { route } from "../../../../http.js";
import { clockInEmployee } from "../../../../modules/shifts/service.js";

export const POST = route(async ({ session }) => {
    return clockInEmployee(
        session.companyId,
        session.employeeId,
    );
});
