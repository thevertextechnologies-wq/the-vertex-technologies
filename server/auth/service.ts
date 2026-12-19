import { resolveFeatureFlags } from "../../src/portal/config/features.js";

import bcrypt from "bcryptjs";
import { z } from "zod/v4";
import { db } from "../db.js";
import { ApiError } from "../http.js";
import {
  sendPasswordResetEmail,
  sendVerificationEmail,
} from "./email.js";
import {
  generateSecureToken,
  hashToken,
  passwordResetExpiry,
  verificationExpiry,
} from "./tokens.js";
import {
  signSession,
  type Session,
  SESSION_MAX_AGE_SECONDS,
} from "./session.js";

// --------------------------------------------------
// Validation
// --------------------------------------------------

const emailSchema = z
  .string()
  .trim()
  .email("Enter a valid email address")
  .max(254)
  .transform((value) => value.toLowerCase());

export const registerSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: emailSchema,
  password: z
    .string()
    .min(12, "Password must contain at least 12 characters")
    .max(128)
    .regex(/[a-z]/, "Password must contain a lowercase letter")
    .regex(/[A-Z]/, "Password must contain an uppercase letter")
    .regex(/[0-9]/, "Password must contain a number")
    .regex(/[^A-Za-z0-9]/, "Password must contain a special character"),
});

export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1).max(128),
});

export const emailOnlySchema = z.object({
  email: emailSchema,
});

export const resetPasswordSchema = z.object({
  token: z.string().min(20).max(200),
  password: registerSchema.shape.password,
});

// --------------------------------------------------
// Password utilities
// --------------------------------------------------

export async function hashPassword(password: string) {
  return bcrypt.hash(password, 12);
}

function isPrismaUniqueConstraintError(error: unknown): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    (error as { code?: string }).code === "P2002"
  );
}
// --------------------------------------------------
// Email verification
// --------------------------------------------------

export async function verifyEmail(token: string) {
  const tokenHash = hashToken(token);
  const now = new Date();

  const user = await db.user.findUnique({
    where: { verificationTokenHash: tokenHash },
    select: {
      id: true,
      emailVerifiedAt: true,
      verificationTokenExpiresAt: true,
    },
  });

  if (!user || user.emailVerifiedAt) {
    throw new ApiError(400, "This verification link is invalid or has already been used");
  }

  if (
    !user.verificationTokenExpiresAt ||
    user.verificationTokenExpiresAt <= now
  ) {
    throw new ApiError(400, "This verification link has expired. Please request a new one.");
  }

  const result = await db.user.updateMany({
    where: {
      id: user.id,
      emailVerifiedAt: null,
      verificationTokenHash: tokenHash,
      verificationTokenExpiresAt: { gt: now },
    },
    data: {
      emailVerifiedAt: now,
      verificationTokenHash: null,
      verificationTokenExpiresAt: null,
    },
  });

  if (result.count !== 1) {
    throw new ApiError(400, "This verification link is invalid or has already been used");
  }

  return {
    message: "Your email has been verified. You can now sign in.",
  };
}

// --------------------------------------------------
// Resend verification email
// --------------------------------------------------

export async function resendVerificationEmail(
  email: string,
) {
  const user = await db.user.findUnique({
    where: { email },
  });

  // Return the same message whether the account exists or not.
  const response = {
    message: "If an unverified account exists for this email, a verification link will be sent.",
  };

  if (!user || user.emailVerifiedAt || !user.isActive) {
    return response;
  }

  const rawToken = generateSecureToken();

  await db.user.update({
    where: { id: user.id },
    data: {
      verificationTokenHash: hashToken(rawToken),
      verificationTokenExpiresAt: verificationExpiry(),
    },
  });

  try {
    await sendVerificationEmail(
      user.email,
      user.name || user.email,
      rawToken,
    );
  } catch (error) {
    console.error("Resend verification email delivery failed", error);
  }

  return response;
}

// --------------------------------------------------
// Login
// --------------------------------------------------


/** A bcrypt hash (cost 12) of a random value, made once per server; never matches a real password. */
let timingDummyHash: Promise<string> | null = null;
const dummyHash = () => (timingDummyHash ??= bcrypt.hash(crypto.randomUUID(), 12));

export async function login(
  input: z.infer<typeof loginSchema>,
) {
  const user = await db.user.findUnique({
    where: { email: input.email },
    include: {
      employees: true,
      memberships: {
        where: {
          isActive: true,
        },
        include: {
          company: true,
        },
        orderBy: {
          createdAt: "asc",
        },
      },
    },
  });

  // Always run bcrypt, even for unknown emails, so response time doesn't reveal
  // which emails have accounts (user enumeration by timing).
  const passwordOk = await bcrypt.compare(input.password, user?.passwordHash ?? (await dummyHash()));
  if (!user || !passwordOk) {
    throw new ApiError(401, "Wrong email or password");
  }

  if (!user.isActive) {
    throw new ApiError(403, "This account has been deactivated");
  }

  if (!user.emailVerifiedAt) {
    throw new ApiError(403, "Please verify your email before signing in");
  }

  const membership = user.memberships[0];

  if (!membership) {
    throw new ApiError(
      403,
      "Your account does not have an active organization membership. Please contact your organization administrator.",
    );
  }

  const employee = user.employees.find(
    (item) => item.companyId === membership.companyId,
  );

  const employeeName = employee
    ? `${employee.firstName} ${employee.lastName}`.trim()
    : null;

  const sessionData = {
    userId: user.id,
    membershipId: membership.id,
    companyId: membership.companyId,
    role: membership.role,
    employeeId: employee?.id ?? null,
    name: user.name || employeeName || user.email,
    company: membership.company.name,
    avatarUrl: user.avatarUrl ?? null,
    mustChangePassword: user.mustChangePassword,
    features: resolveFeatureFlags(membership.company.featureFlags),
  };

  const expiresAt = new Date(
    Date.now() + SESSION_MAX_AGE_SECONDS * 1000,
  );

  const authSession = await db.$transaction(async (tx) => {
    await tx.user.update({
      where: { id: user.id },
      data: { lastLoginAt: new Date() },
    });

    return tx.authSession.create({
      data: {
        userId: user.id,
        activeMembershipId: membership.id,
        expiresAt,
      },
    });
  });

  const session: Session = {
    ...sessionData,
    sessionId: authSession.id,
  };

  const token = await signSession(session, authSession.id);

  return { token, session };
}


// export async function login(
//   input: z.infer<typeof loginSchema>,
// ) {
//   const user = await db.user.findUnique({
//     where: { email: input.email },
//     include: {
//       employee: true,
//       company: true,
//     },
//   });

//   if (!user || !(await bcrypt.compare(input.password, user.passwordHash))) {
//     throw new ApiError(401, "Wrong email or password");
//   }

//   if (!user.isActive) {
//     throw new ApiError(403, "This account has been deactivated");
//   }

//   if (!user.emailVerifiedAt) {
//     throw new ApiError(403, "Please verify your email before signing in");
//   }

//   const employeeName = user.employee
//     ? `${user.employee.firstName} ${user.employee.lastName}`.trim()
//     : null;

//   const sessionData = {
//     userId: user.id,
//     companyId: user.companyId,
//     role: user.role,
//     employeeId: user.employee?.id ?? null,
//     name: user.name || employeeName || user.email,
//     company: user.company.name,
//   };

//   const expiresAt = new Date(
//     Date.now() + SESSION_MAX_AGE_SECONDS * 1000,
//   );

//   // Update login time and create a revocable database session.
//   const authSession = await db.$transaction(async (tx) => {
//     await tx.user.update({
//       where: { id: user.id },
//       data: { lastLoginAt: new Date() },
//     });

//     return tx.authSession.create({
//       data: {
//         userId: user.id,
//         expiresAt,
//       },
//     });
//   });

//   const session: Session = {
//     ...sessionData,
//     sessionId: authSession.id,
//   };

//   const token = await signSession(session, authSession.id);

//   return { token, session };
// }


// --------------------------------------------------
// Forgot password
// --------------------------------------------------

export async function requestPasswordReset(email: string) {
  const response = {
    message: "If an eligible account exists for this email, a password-reset link will be sent.",
  };

  const user = await db.user.findUnique({
    where: { email },
  });

  if (!user || !user.isActive || !user.emailVerifiedAt) {
    return response;
  }

  const rawToken = generateSecureToken();

  await db.user.update({
    where: { id: user.id },
    data: {
      passwordResetTokenHash: hashToken(rawToken),
      passwordResetExpiresAt: passwordResetExpiry(),
    },
  });

  try {
    await sendPasswordResetEmail(
      user.email,
      user.name || user.email,
      rawToken,
    );
  } catch (error) {
    console.error("Password-reset email delivery failed", error);
  }

  return response;
}

// --------------------------------------------------
// Reset password
// --------------------------------------------------

export async function resetPassword(
  input: z.infer<typeof resetPasswordSchema>,
) {
  const tokenHash = hashToken(input.token);
  const now = new Date();

  const user = await db.user.findUnique({
    where: { passwordResetTokenHash: tokenHash },
    select: {
      id: true,
      passwordResetExpiresAt: true,
    },
  });

  if (
    !user ||
    !user.passwordResetExpiresAt ||
    user.passwordResetExpiresAt <= now
  ) {
    throw new ApiError(400, "This password-reset link is invalid or has expired");
  }

  const passwordHash = await hashPassword(input.password);

  await db.$transaction(async (tx) => {
    const result = await tx.user.updateMany({
      where: {
        id: user.id,
        passwordResetTokenHash: tokenHash,
        passwordResetExpiresAt: { gt: now },
      },
      data: {
        passwordHash,
        mustChangePassword: false,
        passwordResetTokenHash: null,
        passwordResetExpiresAt: null,
      },
    });

    if (result.count !== 1) {
      throw new ApiError(400, "This password-reset link is invalid or has expired");
    }

    // Invalidate every web and mobile session after a password change.
    await tx.authSession.updateMany({
      where: {
        userId: user.id,
        revokedAt: null,
      },
      data: {
        revokedAt: now,
      },
    });
  });

  return {
    message: "Your password has been updated. Please sign in again.",
  };
}

// --------------------------------------------------
// Change password (signed in)
// --------------------------------------------------

export const changePasswordSchema = z.object({
  currentPassword: z.string().min(1).max(128),
  newPassword: registerSchema.shape.password,
});

/**
 * A signed-in user replaces their password. Clears the admin-set
 * "must change password" flag and signs out every other session.
 */
export async function changePassword(
  userId: string,
  currentSessionId: string,
  input: z.infer<typeof changePasswordSchema>,
) {
  const user = await db.user.findUnique({
    where: { id: userId },
    select: { id: true, passwordHash: true, isActive: true },
  });

  if (!user || !user.isActive) {
    throw new ApiError(401, "Not signed in");
  }

  if (!(await bcrypt.compare(input.currentPassword, user.passwordHash))) {
    throw new ApiError(400, "Your current password is not correct");
  }

  if (await bcrypt.compare(input.newPassword, user.passwordHash)) {
    throw new ApiError(400, "Choose a new password that is different from the current one");
  }

  const passwordHash = await hashPassword(input.newPassword);
  const now = new Date();

  await db.$transaction([
    db.user.update({
      where: { id: user.id },
      data: {
        passwordHash,
        mustChangePassword: false,
        passwordResetTokenHash: null,
        passwordResetExpiresAt: null,
      },
    }),
    db.authSession.updateMany({
      where: { userId: user.id, revokedAt: null, id: { not: currentSessionId } },
      data: { revokedAt: now },
    }),
  ]);

  return { message: "Your password has been changed." };
}
