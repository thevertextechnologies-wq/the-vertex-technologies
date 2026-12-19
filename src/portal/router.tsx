/**
 * A small History-API router for the workspace. It backs the `next/link` and
 * `next/navigation` shims, so the ported opsora components keep working
 * unchanged. Links outside the workspace (the public site) load normally.
 */
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

type Location = { pathname: string; search: string };

type RouterValue = Location & {
  navigate: (to: string, opts?: { replace?: boolean; scroll?: boolean }) => void;
  refresh: () => void;
  /** Bumped by refresh(): pages refetch their data when it changes. */
  refreshKey: number;
};

const RouterContext = createContext<RouterValue | null>(null);

/** Paths handled by the workspace SPA (everything else belongs to the public site). */
export const PORTAL_PREFIXES = [
  "/login",
  "/forgot-password",
  "/reset-password",
  "/change-password",
  "/verify-email",
  "/accept-invitation",
  "/dashboard",
  "/shifts",
  "/attendance",
  "/people",
  "/insights",
  "/academy",
  "/connect",
  "/pulse",
  "/automations",
  "/settings",
  "/tasks",
  "/chat",
  "/tickets",
];

export function isPortalPath(pathname: string) {
  return PORTAL_PREFIXES.some((p) => pathname === p || pathname.startsWith(`${p}/`));
}

const read = (): Location => ({ pathname: window.location.pathname, search: window.location.search });

export function RouterProvider({ children }: { children: ReactNode }) {
  const [location, setLocation] = useState<Location>(read);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    const onPop = () => setLocation(read());
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const navigate = useCallback((to: string, opts: { replace?: boolean; scroll?: boolean } = {}) => {
    const url = new URL(to, window.location.href);
    if (url.origin !== window.location.origin || !isPortalPath(url.pathname)) {
      // Public site or another origin: full page load.
      if (opts.replace) window.location.replace(url.href);
      else window.location.assign(url.href);
      return;
    }
    const next = url.pathname + url.search + url.hash;
    if (opts.replace) window.history.replaceState(null, "", next);
    else window.history.pushState(null, "", next);
    setLocation({ pathname: url.pathname, search: url.search });
    if (opts.scroll !== false && !url.hash) window.scrollTo(0, 0);
  }, []);

  const refresh = useCallback(() => setRefreshKey((k) => k + 1), []);

  const value = useMemo(() => ({ ...location, navigate, refresh, refreshKey }), [location, navigate, refresh, refreshKey]);
  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>;
}

export function usePortalRouter() {
  const value = useContext(RouterContext);
  if (!value) throw new Error("usePortalRouter must be used inside <RouterProvider>");
  return value;
}
