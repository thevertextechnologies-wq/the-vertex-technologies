import { route } from "../../../../../http.js";
import {
    completeCourseLesson,
    completeLessonInput,
} from "../../../../../modules/academy/service.js";

export const POST = route(async ({ req, params, session }) => {
    const { id } = params;
    const body = completeLessonInput.parse(await req.json());

    return completeCourseLesson(session, id, body);
});