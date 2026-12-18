import { route } from "../../../../../../http.js";
import {
    updateCourseQuizQuestion,
    updateQuizQuestionInput,
} from "../../../../../../modules/academy/service.js";
import { deleteCourseQuizQuestion } from "../../../../../../modules/academy/service.js";


export const PATCH = route(
    async ({ req, params, session }) => {
        const body = updateQuizQuestionInput.parse(await req.json());

        return updateCourseQuizQuestion(
            session,
            params.id,
            params.questionId,
            body,
        );
    },
    { minRole: "ADMIN" },
);


export const DELETE = route(
    async ({ params, session }) => {
        return deleteCourseQuizQuestion(
            session,
            params.id,
            params.questionId,
        );
    },
    { minRole: "ADMIN" },
);