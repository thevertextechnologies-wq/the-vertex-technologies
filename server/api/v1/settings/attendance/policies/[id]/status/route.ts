import { route } from "../../../../../../../http.js";
import {
    attendanceSettingStatusInput,
    updateAttendancePolicyStatus,
} from "../../../../../../../modules/settings/attendance-settings.js";

export const PATCH = route(
    async ({ req, params, session }) => {
        const input = attendanceSettingStatusInput.parse(
            await req.json(),
        );

        return updateAttendancePolicyStatus(
            session.companyId,
            session.userId,
            params.id,
            input.isActive,
        );
    },
    { minRole: "ADMIN" },
);