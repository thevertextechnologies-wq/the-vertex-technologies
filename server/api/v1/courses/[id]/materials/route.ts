import { route } from "../../../../../http.js";
import {
    createCourseMaterial,
    createCourseMaterialInput,
} from "../../../../../modules/academy/service.js";

export const POST = route(
    async ({ req, params, session }) => {
        const body = createCourseMaterialInput.parse(
            await req.json(),
        );

        return createCourseMaterial(
            session,
            params.id,
            body,
        );
    },
    { minRole: "ADMIN" },
);