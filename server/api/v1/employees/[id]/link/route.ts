import { route } from "../../../../../http.js";
import {
    linkEmployeeInput,
    linkEmployeeToUser,
} from "../../../../../modules/people/service.js";

export const POST = route<{ id: string }>(
    async ({ req, session, params }) => {
        const input = linkEmployeeInput.parse(await req.json());

        return linkEmployeeToUser(
            session.companyId,
            session.userId,
            session.role,
            params.id,
            input,
        );
    },
    { minRole: "ADMIN" },
);