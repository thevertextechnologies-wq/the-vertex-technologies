
import { z } from "zod/v4";
import { route } from "../../../../http.js";
import { acceptInvitationForExistingUser } from "../../../../modules/settings/invitations.js";

const acceptExistingInput = z.object({
    token: z.string().min(20).max(200),
});

export const POST = route(async ({ req, session }) => {
    const body = acceptExistingInput.parse(await req.json());

    return acceptInvitationForExistingUser(
        body.token,
        session.userId,
    );
});
