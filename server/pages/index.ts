/**
 * Page data for the workspace screens. In opsora-next each page was a server
 * component that loaded data and rendered a client view; here the loading
 * half runs behind GET /api/v1/_pages/<name> and the browser renders the view.
 */
import { getSession, type Session } from "../auth/session.js";
import { NotFoundSignal, RedirectSignal } from "../next-shim.js";
import { toErrorResponse } from "../http.js";
import type { FeatureKey } from "../../src/portal/config/features.js";
import { pageLoaders } from "./loaders.js";

export type PageOutcome =
  | { kind: "props"; props: unknown }
  | { kind: "redirect"; to: string }
  | { kind: "featureOff"; feature: FeatureKey; canManage: boolean }
  | { kind: "notFound" };

export type PageContext = {
  session: Session;
  params: string[];
  search: URLSearchParams;
};

export type PageLoader = (ctx: PageContext) => Promise<PageOutcome>;

export const props = (value: unknown): PageOutcome => ({ kind: "props", props: value });
export const featureOff = (feature: FeatureKey, canManage: boolean): PageOutcome => ({ kind: "featureOff", feature, canManage });
export const notFoundPage = (): PageOutcome => ({ kind: "notFound" });

/**
 * Server components hand Date objects to client views; JSON would turn them
 * into strings. Tag them so the browser can turn them back into Dates.
 */
export function encodeDates(value: unknown): unknown {
  if (value instanceof Date) return { __date: value.toISOString() };
  if (Array.isArray(value)) return value.map(encodeDates);
  if (value && typeof value === "object") {
    const out: Record<string, unknown> = {};
    for (const [key, item] of Object.entries(value)) {
      if (item !== undefined) out[key] = encodeDates(item);
    }
    return out;
  }
  if (typeof value === "bigint") return Number(value);
  return value;
}

export async function handlePageRequest(request: Request, rest: string): Promise<Response> {
  try {
    const [name, ...params] = rest.split("/").filter(Boolean).map(decodeURIComponent);
    const loader = name ? pageLoaders[name] : undefined;
    if (!loader) return Response.json({ error: "Unknown page" }, { status: 404 });

    const session = await getSession();
    if (!session) return Response.json({ kind: "unauthenticated" }, { status: 401 });
    if (session.mustChangePassword) return Response.json({ kind: "redirect", to: "/change-password" });

    const outcome = await loader({ session, params, search: new URL(request.url).searchParams });
    return Response.json(encodeDates(outcome));
  } catch (error) {
    if (error instanceof RedirectSignal) return Response.json({ kind: "redirect", to: error.location });
    if (error instanceof NotFoundSignal) return Response.json({ kind: "notFound" });
    return toErrorResponse(error);
  }
}
