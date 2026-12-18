/** Browser stand-in for `next/navigation`, backed by the workspace router. */
import { useMemo } from "react";
import { usePortalRouter } from "../router";

export function useRouter() {
  const router = usePortalRouter();
  return useMemo(
    () => ({
      push: (href: string, opts?: { scroll?: boolean }) => router.navigate(href, opts),
      replace: (href: string, opts?: { scroll?: boolean }) => router.navigate(href, { ...opts, replace: true }),
      refresh: () => router.refresh(),
      back: () => window.history.back(),
      forward: () => window.history.forward(),
      prefetch: (_href: string) => {},
    }),
    [router],
  );
}

export function usePathname() {
  return usePortalRouter().pathname;
}

export function useSearchParams() {
  const { search } = usePortalRouter();
  return useMemo(() => new URLSearchParams(search), [search]);
}

export function redirect(href: string): never {
  window.location.assign(href);
  throw new Error(`redirect:${href}`);
}

export function notFound(): never {
  throw new Error("not-found");
}
