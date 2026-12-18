import { route } from "../../../../../http.js";
import {
    createCourseLesson,
    createLessonInput,
} from "../../../../../modules/academy/service.js";

export const POST = route(
    async ({ req, params, session }) => {
        const body = createLessonInput.parse(await req.json());

        return createCourseLesson(session, params.id, body);
    },
    { minRole: "ADMIN" },
);