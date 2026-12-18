import { route } from "../../../../../../../http.js";
import { getCourseMaterialDownloadUrl } from "../../../../../../../modules/academy/service.js";

export const GET = route(async ({ params, session }) => {
    const url = await getCourseMaterialDownloadUrl(
        session,
        params.id,
        params.materialId,
    );

    return Response.redirect(url, 302);
});