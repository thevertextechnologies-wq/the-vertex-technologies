
import {
  clearSessionCookie,
  getSessionFromRequest,
  revokeSession,
} from "../../../../auth/session.js";
import {
  assertSameOrigin,
  toErrorResponse,
} from "../../../../http.js";

/**
 * POST /api/v1/auth/logout
 * Revokes the current web or mobile session.
 */
export async function POST(req: Request) {
  try {
    assertSameOrigin(req);

    const session = await getSessionFromRequest(req);

    if (session) {
      await revokeSession(session.sessionId);
    }

    await clearSessionCookie();

    return Response.json({
      ok: true,
      message: "Successfully signed out",
    });
  } catch (error) {
    return toErrorResponse(error);
  }
}

// import {
//   clearSessionCookie,
//   getSessionFromRequest,
//   revokeSession,
// } from "../../../../auth/session.js";
// import { toErrorResponse } from "../../../../http.js";

// /**
//  * POST /api/v1/auth/logout
//  * Revokes the current web or mobile session.
//  */
// export async function POST(req: Request) {
//   try {
//     const session = await getSessionFromRequest(req);

//     if (session) {
//       await revokeSession(session.sessionId);
//     }

//     await clearSessionCookie();

//     return Response.json({
//       ok: true,
//       message: "Successfully signed out",
//     });
//   } catch (error) {
//     return toErrorResponse(error);
//   }
// }


// // import { clearSessionCookie } from "../../../../auth/session.js";

// // /** POST /api/v1/auth/logout */
// // export async function POST() {
// //   await clearSessionCookie();
// //   return Response.json({ ok: true });
// // }
