
import { z } from "zod/v4";
import { verifyEmail } from "../../../../auth/service.js";
import { assertSameOrigin, toErrorResponse } from "../../../../http.js";
import { enforceAuthRateLimit } from "../../../../auth/auth-rate-limit.js";

const schema = z.object({
    token: z.string().min(20).max(200),
});

export async function POST(req: Request) {
    try {
        assertSameOrigin(req);

        const input = schema.parse(await req.json());

        const rateLimitResponse = await enforceAuthRateLimit(
            req,
            "verify-email",
            input.token,
            {
                ipLimit: 20,
                identityLimit: 5,
                windowMs: 15 * 60 * 1000,
            },
        );

        if (rateLimitResponse) return rateLimitResponse;

        const result = await verifyEmail(input.token);

        return Response.json(result);
    } catch (error) {
        return toErrorResponse(error);
    }
}


// import { z } from "zod/v4";
// import { verifyEmail } from "../../../../auth/service.js";
// import { toErrorResponse } from "../../../../http.js";
// import { enforceAuthRateLimit } from "../../../../auth/auth-rate-limit.js";

// const schema = z.object({
//     token: z.string().min(20).max(200),
// });

// export async function POST(req: Request) {
//     try {
//         const input = schema.parse(await req.json());

//         const rateLimitResponse = await enforceAuthRateLimit(
//             req,
//             "verify-email",
//             input.token,
//             {
//                 ipLimit: 20,
//                 identityLimit: 5,
//                 windowMs: 15 * 60 * 1000,
//             },
//         );

//         if (rateLimitResponse) return rateLimitResponse;

//         const result = await verifyEmail(input.token);

//         return Response.json(result);
//     } catch (error) {
//         return toErrorResponse(error);
//     }
// }


// // import { z } from "zod/v4";
// // import { verifyEmail } from "../../../../auth/service.js";
// // import { toErrorResponse } from "../../../../http.js";

// // const schema = z.object({
// //     token: z.string().min(20).max(200),
// // });

// // export async function POST(req: Request) {
// //     try {
// //         const input = schema.parse(await req.json());
// //         const result = await verifyEmail(input.token);

// //         return Response.json(result);
// //     } catch (error) {
// //         return toErrorResponse(error);
// //     }
// // }
