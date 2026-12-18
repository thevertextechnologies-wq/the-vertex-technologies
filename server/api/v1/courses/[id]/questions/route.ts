import { route } from "../../../../../http.js";
import {
    createCourseQuizQuestion,
    createQuizQuestionInput,
} from "../../../../../modules/academy/service.js";

export const POST = route(
    async ({ req, params, session }) => {
        const body = createQuizQuestionInput.parse(await req.json());

        return createCourseQuizQuestion(session, params.id, body);
    },
    { minRole: "ADMIN" },
);