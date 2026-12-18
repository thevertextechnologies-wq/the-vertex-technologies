
import {
    emailOnlySchema,
    resendVerificationEmail,
} from "../../../../auth/service.js";
import { assertSameOrigin, toErrorResponse } from "../../../../http.js";
import { enforceAuthRateLimit } from "../../../../auth/auth-rate-limit.js";

export async function POST(req: Request) {
    try {
        assertSameOrigin(req);

        const input = emailOnlySchema.parse(await req.json());

        const rateLimitResponse = await enforceAuthRateLimit(
            req,
            "resend-verification",
            input.email,
            {
                ipLimit: 10,
                identityLimit: 3,
                windowMs: 60 * 60 * 1000,
            },
        );

        if (rateLimitResponse) return rateLimitResponse;

        const result = await resendVerificationEmail(input.email);

        return Response.json(result);
    } catch (error) {
        return toErrorResponse(error);
    }
}

// import {
//     emailOnlySchema,
//     resendVerificationEmail,
// } from "../../../../auth/service.js";
// import { toErrorResponse } from "../../../../http.js";
// import { enforceAuthRateLimit } from "../../../../auth/auth-rate-limit.js";

// export async function POST(req: Request) {
//     try {
//         const input = emailOnlySchema.parse(await req.json());

//         const rateLimitResponse = await enforceAuthRateLimit(
//             req,
//             "resend-verification",
//             input.email,
//             {
//                 ipLimit: 10,
//                 identityLimit: 3,
//                 windowMs: 60 * 60 * 1000,
//             },
//         );

//         if (rateLimitResponse) return rateLimitResponse;

//         const result = await resendVerificationEmail(input.email);

//         return Response.json(result);
//     } catch (error) {
//         return toErrorResponse(error);
//     }
// }


// // import {
// //     emailOnlySchema,
// //     resendVerificationEmail,
// // } from "../../../../auth/service.js";
// // import { toErrorResponse } from "../../../../http.js";

// // export async function POST(req: Request) {
// //     try {
// //         const input = emailOnlySchema.parse(await req.json());
// //         const result = await resendVerificationEmail(input.email);

// //         return Response.json(result);
// //     } catch (error) {
// //         return toErrorResponse(error);
// //     }
// // }
