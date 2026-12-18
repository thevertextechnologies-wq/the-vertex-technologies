
import { route } from "../../../http.js";
import {
    createCourse,
    createCourseInput,
    listCourses,
} from "../../../modules/academy/service.js";

/** GET /api/v1/courses — list active-company courses. */
export const GET = route(async ({ session }) => {
    return listCourses(session);
});

/** POST /api/v1/courses — create a draft course. */
export const POST = route(
    async ({ req, session }) => {
        const body = createCourseInput.parse(await req.json());
        return createCourse(session, body);
    },
    { minRole: "ADMIN" },
);
