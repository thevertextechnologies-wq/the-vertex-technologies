import { route } from "../../../../../../http.js";
import { deleteCourseMaterial } from "../../../../../../modules/academy/service.js";

export const DELETE = route(
    async ({ params, session }) => {
        return deleteCourseMaterial(
            session,
            params.id,
            params.materialId,
        );
    },
    { minRole: "ADMIN" },
);