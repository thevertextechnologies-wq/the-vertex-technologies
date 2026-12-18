/**
 * Sends mail through the Gmail API with the OAuth refresh token the Vertex
 * site already uses for its contact forms (api/send-email.ts).
 * Env: GMAIL_CLIENT_ID, GMAIL_CLIENT_SECRET, GMAIL_REFRESH_TOKEN, GMAIL_SENDER.
 */
const TIMEOUT_MS = 12000;

function env(name: string) {
  return (process.env[name] ?? "").trim();
}

async function fetchWithTimeout(url: string, init: RequestInit) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    return await fetch(url, { ...init, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

export function isGmailConfigured() {
  return Boolean(env("GMAIL_CLIENT_ID") && env("GMAIL_CLIENT_SECRET") && env("GMAIL_REFRESH_TOKEN") && env("GMAIL_SENDER"));
}

async function accessToken() {
  const response = await fetchWithTimeout("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: env("GMAIL_CLIENT_ID"),
      client_secret: env("GMAIL_CLIENT_SECRET"),
      refresh_token: env("GMAIL_REFRESH_TOKEN"),
      grant_type: "refresh_token",
    }).toString(),
  });
  const payload = (await response.json().catch(() => null)) as { access_token?: string; error_description?: string; error?: string } | null;
  if (!response.ok || !payload?.access_token) {
    throw new Error(`Gmail token request failed: ${payload?.error_description || payload?.error || response.status}`);
  }
  return payload.access_token;
}

const b64 = (value: string) => Buffer.from(value, "utf-8").toString("base64");
const b64url = (value: string) => b64(value).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
/** RFC 2047 so subjects with non-ASCII characters (é, —, ’) survive. */
const encodeHeader = (value: string) => (/^[\x20-\x7e]*$/.test(value) ? value : `=?UTF-8?B?${b64(value)}?=`);
const stripHeader = (value: string) => value.replace(/[\r\n]+/g, " ").trim();

export async function sendMail(message: { to: string; subject: string; html: string; text: string; replyTo?: string }) {
  if (!isGmailConfigured()) {
    throw new Error("Email is not configured. Set GMAIL_CLIENT_ID, GMAIL_CLIENT_SECRET, GMAIL_REFRESH_TOKEN and GMAIL_SENDER.");
  }

  const boundary = `vx_${crypto.randomUUID()}`;
  const mime = [
    `From: The Vertex Technologies <${env("GMAIL_SENDER")}>`,
    `To: ${stripHeader(message.to)}`,
    ...(message.replyTo ? [`Reply-To: ${stripHeader(message.replyTo)}`] : []),
    `Subject: ${encodeHeader(stripHeader(message.subject))}`,
    "MIME-Version: 1.0",
    `Content-Type: multipart/alternative; boundary="${boundary}"`,
    "",
    `--${boundary}`,
    "Content-Type: text/plain; charset=UTF-8",
    "Content-Transfer-Encoding: base64",
    "",
    b64(message.text),
    `--${boundary}`,
    "Content-Type: text/html; charset=UTF-8",
    "Content-Transfer-Encoding: base64",
    "",
    b64(message.html),
    `--${boundary}--`,
  ].join("\r\n");

  const response = await fetchWithTimeout("https://gmail.googleapis.com/gmail/v1/users/me/messages/send", {
    method: "POST",
    headers: { Authorization: `Bearer ${await accessToken()}`, "Content-Type": "application/json" },
    body: JSON.stringify({ raw: b64url(mime) }),
  });

  if (!response.ok) {
    const payload = (await response.json().catch(() => null)) as { error?: { message?: string } } | null;
    throw new Error(`Gmail send failed: ${payload?.error?.message || response.status}`);
  }
}
