
import { login, loginSchema } from "../../../../auth/service.js";
import { setSessionCookie } from "../../../../auth/session.js";
import { assertSameOrigin, toErrorResponse } from "../../../../http.js";
import { enforceAuthRateLimit } from "../../../../auth/auth-rate-limit.js";

export async function POST(req: Request) {
  try {
    assertSameOrigin(req);

    const input = loginSchema.parse(await req.json());

    const rateLimitResponse = await enforceAuthRateLimit(
      req,
      "login",
      input.email,
      {
        ipLimit: 30,
        identityLimit: 10,
        windowMs: 15 * 60 * 1000,
      },
    );

    if (rateLimitResponse) return rateLimitResponse;

    const { token, session } = await login(input);

    await setSessionCookie(token);

    const isMobile = req.headers.get("x-client-type") === "mobile";

    return Response.json({
      user: session,
      ...(isMobile ? { token } : {}),
    });
  } catch (error) {
    return toErrorResponse(error);
  }
}
