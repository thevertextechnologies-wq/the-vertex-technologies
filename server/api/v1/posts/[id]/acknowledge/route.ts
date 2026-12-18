
import { route } from "../../../../../http.js";
import { acknowledgePost } from "../../../../../modules/connect/service.js";

export const POST = route<{ id: string }>(
    async ({ session, params }) =>
        acknowledgePost(session, params.id),
);
