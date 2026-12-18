/**
 * Loads a page's data from /api/v1/_pages/<name> (the ported server-component
 * half) and renders the view. router.refresh() refetches in the background
 * and keeps the current screen, like Next's soft refresh.
 */
import { useEffect, useRef, useState, type ReactNode } from "react";
import { FeatureOff } from "@portal/components/layout/FeatureOff";
import type { FeatureKey } from "@portal/config/features";
import Link from "@portal/shims/next-link";
import { usePortalRouter } from "./router";

type Outcome =
  | { kind: "props"; props: unknown }
  | { kind: "redirect"; to: string }
  | { kind: "featureOff"; feature: FeatureKey; canManage: boolean }
  | { kind: "notFound" }
  | { kind: "error"; message: string };

/** Turn the server's {__date: iso} tags back into Date objects. */
function reviveDates(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(reviveDates);
  if (value && typeof value === "object") {
    const record = value as Record<string, unknown>;
    if (typeof record.__date === "string" && Object.keys(record).length === 1) return new Date(record.__date);
    const out: Record<string, unknown> = {};
    for (const [key, item] of Object.entries(record)) out[key] = reviveDates(item);
    return out;
  }
  return value;
}

export function PageLoading() {
  return (
    <div className="grid grid-cols-12 gap-4 pt-16">
      {["xl:col-span-3", "xl:col-span-4", "xl:col-span-5", "xl:col-span-7", "xl:col-span-5", "xl:col-span-12"].map((c, i) => (
        <div key={i} className={`glass col-span-12 h-56 rounded-[var(--radius-glass)] ${c}`}>
          <div className="skeleton m-5 h-4 w-32 rounded-full" />
        </div>
      ))}
    </div>
  );
}

export function NotFoundView() {
  return (
    <div className="glass mx-auto mt-10 max-w-lg rounded-[var(--radius-glass)] p-8 text-center animate-reveal">
      <h1 className="font-display text-2xl font-bold">Not found</h1>
      <p className="mt-2 text-sm text-white/70">This page doesn&apos;t exist or you don&apos;t have access to it.</p>
      <Link href="/dashboard" className="mt-6 inline-block rounded-full bg-navy-700 px-5 py-2 text-sm font-bold text-silk">
        Back to dashboard
      </Link>
    </div>
  );
}

export function ServerPage<P>({
  name,
  params = [],
  fallback,
  children,
}: {
  name: string;
  params?: string[];
  fallback?: ReactNode;
  children: (props: P) => ReactNode;
}) {
  const router = usePortalRouter();
  const key = [name, ...params].map(encodeURIComponent).join("/");
  const [state, setState] = useState<{ key: string; search: string; outcome: Outcome } | null>(null);
  const navigateRef = useRef(router.navigate);
  navigateRef.current = router.navigate;

  useEffect(() => {
    const controller = new AbortController();
    const search = router.search;
    (async () => {
      try {
        const res = await fetch(`/api/v1/_pages/${key}${search}`, { signal: controller.signal, cache: "no-store" });
        if (res.status === 401) {
          const next = window.location.pathname + window.location.search;
          navigateRef.current(`/login?next=${encodeURIComponent(next)}`, { replace: true });
          return;
        }
        const body = await res.json().catch(() => null);
        if (!res.ok || !body) {
          setState({ key, search, outcome: { kind: "error", message: body?.error ?? "Something went wrong" } });
          return;
        }
        const outcome = reviveDates(body) as Outcome;
        if (outcome.kind === "redirect") {
          navigateRef.current(outcome.to, { replace: true });
          return;
        }
        setState({ key, search, outcome });
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") return;
        setState({ key, search, outcome: { kind: "error", message: "Could not reach the server. Check your connection." } });
      }
    })();
    return () => controller.abort();
  }, [key, router.search, router.refreshKey]);

  // A different page (or different query) shows the skeleton; a refresh keeps the current view.
  if (!state || state.key !== key) return <>{fallback ?? <PageLoading />}</>;

  const { outcome } = state;
  if (outcome.kind === "featureOff") return <FeatureOff feature={outcome.feature} canManage={outcome.canManage} />;
  if (outcome.kind === "notFound") return <NotFoundView />;
  if (outcome.kind === "error") {
    return (
      <div className="glass mx-auto mt-10 max-w-lg rounded-[var(--radius-glass)] p-8 text-center">
        <h1 className="font-display text-xl font-bold">Couldn&apos;t load this page</h1>
        <p className="mt-2 text-sm text-white/70">{outcome.message}</p>
        <button onClick={() => router.refresh()} className="mt-6 rounded-full bg-navy-700 px-5 py-2 text-sm font-bold text-silk">
          Try again
        </button>
      </div>
    );
  }
  if (outcome.kind !== "props") return <PageLoading />;
  return <>{children(outcome.props as P)}</>;
}
