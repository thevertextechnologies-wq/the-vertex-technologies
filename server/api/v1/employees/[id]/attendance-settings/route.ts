import { route } from "../../../../../http.js";
import {
    employeeAttendanceSettingsInput,
    updateEmployeeAttendanceSettings,
} from "../../../../../modules/settings/attendance-settings.js";

export const PATCH = route<{ id: string }>(
    async ({ req, session, params }) => {
        const input = employeeAttendanceSettingsInput.parse(
            await req.json(),
        );

        return updateEmployeeAttendanceSettings(
            session.companyId,
            session.userId,
            params.id,
            input,
        );
    },
    { minRole: "ADMIN" },
);