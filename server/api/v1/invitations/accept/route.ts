
import {
    acceptNewInvitation,
    acceptNewInvitationInput,
} from "../../../../modules/settings/invitations.js";
import {
    assertSameOrigin,
    toErrorResponse,
} from "../../../../http.js";
import { enforceAuthRateLimit } from "../../../../auth/auth-rate-limit.js";

export async function POST(req: Request) {
    try {
        assertSameOrigin(req);

        const input = acceptNewInvitationInput.parse(await req.json());

        const rateLimitResponse = await enforceAuthRateLimit(
            req,
            "invitation-accept",
            input.token,
            {
                ipLimit: 10,
                identityLimit: 5,
                windowMs: 60 * 60 * 1000,
            },
        );

        if (rateLimitResponse) return rateLimitResponse;

        const result = await acceptNewInvitation(input);

        return Response.json(result, { status: 201 });
    } catch (error) {
        return toErrorResponse(error);
    }
}
