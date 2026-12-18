import { sendMail } from "../gmail.js";

/** Public site origin used in email links, e.g. https://www.thevertextechnologies.com */
function appUrl() {
  const value = process.env.APP_URL;
  if (!value) throw new Error("APP_URL must be configured.");
  return value.replace(/\/+$/, "");
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (char) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[char];
  });
}

const PRODUCT = "Vertex Workspace";

/** Vertex-branded email shell: charcoal header, brand-red button. */
function layout(heading: string, body: string, button: { label: string; url: string }, footer: string) {
  return `<!DOCTYPE html>
<html>
  <body style="margin:0;padding:32px;background:#fbf8f1;font-family:Arial,Helvetica,sans-serif;color:#1a1f29;">
    <div style="max-width:560px;margin:auto;background:#ffffff;border-radius:14px;overflow:hidden;border:1px solid #ece6d8;">
      <div style="background:#1a1f29;padding:20px 32px;">
        <span style="color:#ffffff;font-size:18px;font-weight:bold;letter-spacing:0.3px;">The Vertex Technologies</span>
        <span style="color:#f1a934;font-size:13px;"> · ${PRODUCT}</span>
      </div>
      <div style="padding:32px;">
        <h2 style="margin:0 0 16px;color:#1a1f29;">${heading}</h2>
        ${body}
        <p style="margin:32px 0;">
          <a href="${escapeHtml(button.url)}"
             style="background:#da4838;color:#ffffff;padding:14px 24px;text-decoration:none;border-radius:8px;font-weight:bold;display:inline-block;">
            ${button.label}
          </a>
        </p>
        <p style="color:#6b7280;font-size:13px;">${footer}</p>
      </div>
    </div>
  </body>
</html>`;
}

export async function sendVerificationEmail(email: string, name: string, token: string) {
  const verificationUrl = `${appUrl()}/verify-email?token=${encodeURIComponent(token)}`;

  await sendMail({
    to: email,
    subject: `Verify your ${PRODUCT} account`,
    text: [
      `Hello ${name},`,
      "",
      `Please verify your email to activate your ${PRODUCT} account:`,
      verificationUrl,
      "",
      "This link expires in 24 hours.",
      "If you did not create this account, you can ignore this email.",
    ].join("\n"),
    html: layout(
      `Welcome to ${PRODUCT}`,
      `<p>Hello ${escapeHtml(name)},</p><p>Please verify your email address to activate your account.</p><p>This link expires in 24 hours.</p>`,
      { label: "Verify Email Address", url: verificationUrl },
      "If you did not create this account, you can ignore this email.",
    ),
  });
}

export async function sendPasswordResetEmail(email: string, name: string, token: string) {
  const resetUrl = `${appUrl()}/reset-password?token=${encodeURIComponent(token)}`;

  await sendMail({
    to: email,
    subject: `Reset your ${PRODUCT} password`,
    text: [
      `Hello ${name},`,
      "",
      `We received a request to reset your ${PRODUCT} password.`,
      "Use this link to choose a new password:",
      resetUrl,
      "",
      "This link expires in 30 minutes.",
      "If you did not request a password reset, ignore this email.",
    ].join("\n"),
    html: layout(
      "Password reset",
      `<p>Hello ${escapeHtml(name)},</p><p>We received a request to reset your ${PRODUCT} password.</p><p>This link expires in 30 minutes.</p>`,
      { label: "Reset Password", url: resetUrl },
      "If you did not request this, you can safely ignore this email.",
    ),
  });
}

export async function sendOrganizationInvitationEmail(
  email: string,
  inviterName: string,
  companyName: string,
  role: string,
  token: string,
) {
  const invitationUrl = `${appUrl()}/accept-invitation?token=${encodeURIComponent(token)}`;

  await sendMail({
    to: email,
    subject: `You're invited to join ${companyName} on ${PRODUCT}`,
    text: [
      "Hello,",
      "",
      `${inviterName} has invited you to join ${companyName} on ${PRODUCT}.`,
      `Your assigned role: ${role}`,
      "",
      "Accept your invitation and create your account using this link:",
      invitationUrl,
      "",
      "This invitation expires in 7 days.",
      "If you weren't expecting this invitation, you can ignore this email.",
    ].join("\n"),
    html: layout(
      "You're invited",
      `<p>Hello,</p><p><strong>${escapeHtml(inviterName)}</strong> has invited you to join <strong>${escapeHtml(companyName)}</strong> on ${PRODUCT}.</p><p>Your assigned role: <strong>${escapeHtml(role)}</strong></p><p>This invitation expires in 7 days.</p>`,
      { label: "Accept Invitation", url: invitationUrl },
      "If you weren't expecting this invitation, you can ignore this email.",
    ),
  });
}
