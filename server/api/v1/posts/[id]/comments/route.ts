import { route } from "../../../../../http.js";
import {
    createCommentInput,
    createPostComment,
} from "../../../../../modules/connect/service.js";

export const POST = route<{ id: string }>(
    async ({ req, session, params }) => {
        const input = createCommentInput.parse(await req.json());
        return createPostComment(session, params.id, input);
    },
);