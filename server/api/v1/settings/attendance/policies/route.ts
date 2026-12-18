import { route } from "../../../../../http.js";
import {
    attendancePolicyInput,
    createAttendancePolicy,
} from "../../../../../modules/settings/attendance-settings.js";

export const POST = route(
    async ({ req, session }) => {
        const input = attendancePolicyInput.parse(await req.json());

        return createAttendancePolicy(
            session.companyId,
            session.userId,
            input,
        );
    },
    { minRole: "ADMIN" },
);