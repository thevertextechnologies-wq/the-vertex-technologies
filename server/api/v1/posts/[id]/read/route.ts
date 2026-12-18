
import { route } from "../../../../../http.js";
import { markPostRead } from "../../../../../modules/connect/service.js";

export const POST = route<{ id: string }>(
    async ({ session, params }) =>
        markPostRead(session, params.id),
);
