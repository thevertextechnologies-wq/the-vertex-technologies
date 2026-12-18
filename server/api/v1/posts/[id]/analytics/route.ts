import { route } from "../../../../../http.js";
import { getPostAnalytics } from "../../../../../modules/connect/service.js";

export const GET = route<{ id: string }>(
    async ({ session, params }) =>
        getPostAnalytics(session, params.id),
    { minRole: "MANAGER" },
);