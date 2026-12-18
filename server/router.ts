/**
 * One entry point for the whole workspace API. Vercel's Hobby plan caps the
 * number of functions, so every `/api/v1/*` and `/api/cron/*` request lands in
 * a single function and is dispatched here to the ported route handlers.
 */
import { routeTable } from "./routes.gen.js";
import { runWithRequest } from "./next-shim.js";
import { handlePageRequest } from "./pages/index.js";

type Handler = (req: Request, ctx: { params: Promise<Record<string, string>> }) => Promise<Response> | Response;

const compiled = routeTable.map((route) => {
  const names: string[] = [];
  const source = route.pattern
    .split("/")
    .map((segment) => {
      if (segment.startsWith(":")) {
        names.push(segment.slice(1));
        return "([^/]+)";
      }
      return segment.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    })
    .join("/");
  return { ...route, names, regex: new RegExp(`^${source}/?$`) };
});

function match(pathname: string) {
  for (const route of compiled) {
    const hit = route.regex.exec(pathname);
    if (!hit) continue;
    const params: Record<string, string> = {};
    route.names.forEach((name, i) => (params[name] = decodeURIComponent(hit[i + 1])));
    return { route, params };
  }
  return null;
}

export type DispatchResult = { response: Response; setCookies: string[] };

export async function dispatch(request: Request): Promise<DispatchResult> {
  const { pathname } = new URL(request.url);

  if (pathname.startsWith("/api/v1/_pages/")) {
    return runWithRequest(request, () => handlePageRequest(request, pathname.slice("/api/v1/_pages/".length))).then(
      ({ result, setCookies }) => ({ response: result, setCookies }),
    );
  }

  const found = match(pathname);
  if (!found) {
    return { response: Response.json({ error: "Not found" }, { status: 404 }), setCookies: [] };
  }

  const method = request.method.toUpperCase() === "HEAD" ? "GET" : request.method.toUpperCase();
  const handler = found.route.mod[method] as Handler | undefined;
  if (typeof handler !== "function") {
    return { response: Response.json({ error: "Method not allowed" }, { status: 405 }), setCookies: [] };
  }

  const { result, setCookies } = await runWithRequest(request, async () =>
    handler(request, { params: Promise.resolve(found.params) }),
  );
  return { response: result, setCookies };
}
