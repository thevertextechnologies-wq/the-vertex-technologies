import { route } from "../../../../../../http.js";
import {
    createAcademyUploadSignature,
    createAcademyUploadSignatureInput,
} from "../../../../../../modules/academy/service.js";

export const POST = route(
    async ({ req, params, session }) => {
        const body = createAcademyUploadSignatureInput.parse(
            await req.json(),
        );

        return createAcademyUploadSignature(
            session,
            params.id,
            body,
        );
    },
    { minRole: "ADMIN" },
);