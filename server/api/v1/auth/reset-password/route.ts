
import {
    resetPassword,
    resetPasswordSchema,
} from "../../../../auth/service.js";
import { assertSameOrigin, toErrorResponse } from "../../../../http.js";
import { enforceAuthRateLimit } from "../../../../auth/auth-rate-limit.js";

export async function POST(req: Request) {
    try {
        assertSameOrigin(req);

        const input = resetPasswordSchema.parse(await req.json());

        const rateLimitResponse = await enforceAuthRateLimit(
            req,
            "reset-password",
            input.token,
            {
                ipLimit: 10,
                identityLimit: 5,
                windowMs: 15 * 60 * 1000,
            },
        );

        if (rateLimitResponse) return rateLimitResponse;

        const result = await resetPassword(input);

        return Response.json(result);
    } catch (error) {
        return toErrorResponse(error);
    }
}

// import {
//     resetPassword,
//     resetPasswordSchema,
// } from "../../../../auth/service.js";
// import { toErrorResponse } from "../../../../http.js";
// import { enforceAuthRateLimit } from "../../../../auth/auth-rate-limit.js";

// export async function POST(req: Request) {
//     try {
//         const input = resetPasswordSchema.parse(await req.json());

//         const rateLimitResponse = await enforceAuthRateLimit(
//             req,
//             "reset-password",
//             input.token,
//             {
//                 ipLimit: 10,
//                 identityLimit: 5,
//                 windowMs: 15 * 60 * 1000,
//             },
//         );

//         if (rateLimitResponse) return rateLimitResponse;

//         const result = await resetPassword(input);

//         return Response.json(result);
//     } catch (error) {
//         return toErrorResponse(error);
//     }
// }

// // import {
// //     resetPassword,
// //     resetPasswordSchema,
// // } from "../../../../auth/service.js";
// // import { toErrorResponse } from "../../../../http.js";

// // export async function POST(req: Request) {
// //     try {
// //         const input = resetPasswordSchema.parse(await req.json());
// //         const result = await resetPassword(input);

// //         return Response.json(result);
// //     } catch (error) {
// //         return toErrorResponse(error);
// //     }
// // }
