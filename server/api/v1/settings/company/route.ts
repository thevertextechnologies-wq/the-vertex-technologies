
import { route } from "../../../../http.js";
import {
    companyProfileInput,
    getCompanyProfile,
    updateCompanyProfile,
} from "../../../../modules/settings/service.js";

export const GET = route(async ({ session }) =>
    getCompanyProfile(session.companyId),
);

export const PATCH = route(
    async ({ req, session }) => {
        const input = companyProfileInput.parse(await req.json());

        return updateCompanyProfile(session.companyId, input);
    },
    { minRole: "ADMIN" },
);
