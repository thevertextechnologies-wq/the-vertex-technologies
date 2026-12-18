
import { route } from "../../../../http.js";
import { clockOutEmployee } from "../../../../modules/shifts/service.js";

export const POST = route(async ({ session }) => {
    return clockOutEmployee(
        session.companyId,
        session.employeeId,
    );
});
