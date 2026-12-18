import { route } from "../../../http.js";
import { getDashboard } from "../../../modules/insights/service.js";

export const GET = route(
    async ({ session }) => getDashboard(session),
    { minRole: "MANAGER" },
);