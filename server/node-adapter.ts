/**
 * Bridges Node's (req, res) — used by Vercel Node functions and the Vite dev
 * server — to the Web Request/Response handlers in `router.ts`.
 */
import type { IncomingMessage, ServerResponse } from "node:http";
import { dispatch } from "./router.js";

function readBody(req: IncomingMessage): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    req.on("data", (chunk) => chunks.push(Buffer.from(chunk)));
    req.on("end", () => resolve(Buffer.concat(chunks)));
    req.on("error", reject);
  });
}

function toRequest(req: IncomingMessage, body: Buffer | undefined) {
  const proto = (req.headers["x-forwarded-proto"] as string | undefined)?.split(",")[0] ?? "http";
  const host = req.headers["x-forwarded-host"] ?? req.headers.host ?? "localhost";
  const url = new URL(req.url ?? "/", `${proto}://${host}`);

  // vercel.json rewrites /api/v1/* to this function as ?__route=v1/...; restore the real path.
  const routed = url.searchParams.get("__route");
  if (routed !== null) {
    url.pathname = `/api/${routed.replace(/^\/+/, "")}`;
    url.searchParams.delete("__route");
  }

  const headers = new Headers();
  for (const [key, value] of Object.entries(req.headers)) {
    if (value === undefined) continue;
    if (Array.isArray(value)) value.forEach((v) => headers.append(key, v));
    else headers.set(key, value);
  }

  return new Request(url, {
    method: req.method,
    headers,
    body: body && body.length ? new Uint8Array(body) : undefined,
  });
}

export async function handleNodeRequest(req: IncomingMessage, res: ServerResponse) {
  try {
    const method = (req.method ?? "GET").toUpperCase();
    const body = method === "GET" || method === "HEAD" ? undefined : await readBody(req);
    const { response, setCookies } = await dispatch(toRequest(req, body));

    res.statusCode = response.status;
    response.headers.forEach((value, key) => {
      if (key.toLowerCase() !== "set-cookie") res.setHeader(key, value);
    });
    const cookies = [...(response.headers.getSetCookie?.() ?? []), ...setCookies];
    if (cookies.length) res.setHeader("Set-Cookie", cookies);
    if (!res.hasHeader("Cache-Control")) res.setHeader("Cache-Control", "no-store");

    const buffer = Buffer.from(await response.arrayBuffer());
    res.end(method === "HEAD" ? undefined : buffer);
  } catch (error) {
    console.error("[portal api] unhandled error", error);
    if (!res.headersSent) {
      res.statusCode = 500;
      res.setHeader("Content-Type", "application/json");
    }
    res.end(JSON.stringify({ error: "Something went wrong" }));
  }
}
