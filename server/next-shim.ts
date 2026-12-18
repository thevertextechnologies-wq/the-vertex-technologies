/**
 * Minimal stand-ins for the Next.js server APIs the ported opsora code uses
 * (`next/headers`, `next/navigation`, `next/server`). Each API request runs
 * inside `runWithRequest`, so `headers()` and `cookies()` read the current
 * request and cookie writes are collected for the response.
 */
import { AsyncLocalStorage } from "node:async_hooks";

type CookieOptions = {
  httpOnly?: boolean;
  secure?: boolean;
  sameSite?: "lax" | "strict" | "none";
  path?: string;
  maxAge?: number;
};

type RequestStore = {
  request: Request;
  setCookies: string[];
};

const storage = new AsyncLocalStorage<RequestStore>();

export function runWithRequest<T>(request: Request, fn: () => Promise<T>) {
  const store: RequestStore = { request, setCookies: [] };
  return storage.run(store, async () => ({ result: await fn(), setCookies: store.setCookies }));
}

function currentStore() {
  const store = storage.getStore();
  if (!store) throw new Error("headers()/cookies() called outside an API request");
  return store;
}

function parseCookies(header: string | null) {
  const map = new Map<string, string>();
  for (const part of (header ?? "").split(/;\s*/)) {
    const eq = part.indexOf("=");
    if (eq > 0) map.set(part.slice(0, eq), decodeURIComponent(part.slice(eq + 1)));
  }
  return map;
}

function serializeCookie(name: string, value: string, opts: CookieOptions = {}) {
  const parts = [`${name}=${encodeURIComponent(value)}`, `Path=${opts.path ?? "/"}`];
  if (opts.maxAge !== undefined) parts.push(`Max-Age=${opts.maxAge}`);
  if (opts.httpOnly) parts.push("HttpOnly");
  if (opts.secure) parts.push("Secure");
  if (opts.sameSite) parts.push(`SameSite=${opts.sameSite[0].toUpperCase()}${opts.sameSite.slice(1)}`);
  return parts.join("; ");
}

export async function headers() {
  return currentStore().request.headers;
}

export async function cookies() {
  const store = currentStore();
  const jar = parseCookies(store.request.headers.get("cookie"));
  return {
    get(name: string) {
      const value = jar.get(name);
      return value === undefined ? undefined : { name, value };
    },
    has(name: string) {
      return jar.has(name);
    },
    set(name: string, value: string, opts?: CookieOptions) {
      jar.set(name, value);
      store.setCookies.push(serializeCookie(name, value, opts));
    },
    delete(name: string) {
      jar.delete(name);
      store.setCookies.push(serializeCookie(name, "", { path: "/", maxAge: 0 }));
    },
  };
}

/** Next re-throws its own control-flow errors here; nothing to do outside Next. */
export function unstable_rethrow(_error: unknown) {}

/** Next's "render at request time" marker; every API call here already is. */
export async function connection() {}

export class RedirectSignal extends Error {
  constructor(public location: string) {
    super(`redirect:${location}`);
  }
}

export class NotFoundSignal extends Error {
  constructor() {
    super("not-found");
  }
}

export function redirect(location: string): never {
  throw new RedirectSignal(location);
}

export function notFound(): never {
  throw new NotFoundSignal();
}
