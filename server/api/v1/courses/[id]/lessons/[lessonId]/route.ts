import { route } from "../../../../../../http.js";
import {
    updateCourseLesson,
    updateLessonInput,
} from "../../../../../../modules/academy/service.js";

export const PATCH = route(
    async ({ req, params, session }) => {
        const body = updateLessonInput.parse(await req.json());

        return updateCourseLesson(
            session,
            params.id,
            params.lessonId,
            body,
        );
    },
    { minRole: "ADMIN" },
);