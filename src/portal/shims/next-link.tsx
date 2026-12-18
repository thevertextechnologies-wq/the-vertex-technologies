/** Browser stand-in for `next/link`: client-side navigation inside the workspace. */
import { forwardRef, type AnchorHTMLAttributes, type MouseEvent } from "react";
import { usePortalRouter } from "../router";

type Href = string | { pathname?: string; query?: Record<string, string | number | undefined> };

type LinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  href: Href;
  replace?: boolean;
  scroll?: boolean;
  prefetch?: boolean | null;
};

function toHref(href: Href) {
  if (typeof href === "string") return href;
  const query = new URLSearchParams();
  for (const [k, v] of Object.entries(href.query ?? {})) if (v !== undefined) query.set(k, String(v));
  const qs = query.toString();
  return `${href.pathname ?? ""}${qs ? `?${qs}` : ""}`;
}

const Link = forwardRef<HTMLAnchorElement, LinkProps>(function Link(
  { href, replace, scroll, prefetch: _prefetch, onClick, target, ...rest },
  ref,
) {
  const router = usePortalRouter();
  const url = toHref(href);

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event);
    if (event.defaultPrevented) return;
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (target && target !== "_self") return;
    if (rest.download !== undefined) return;
    // API links (file downloads) and other origins load normally.
    const resolved = new URL(url, window.location.href);
    if (resolved.origin !== window.location.origin || resolved.pathname.startsWith("/api/")) return;
    event.preventDefault();
    router.navigate(url, { replace, scroll });
  }

  return <a ref={ref} href={url} target={target} onClick={handleClick} {...rest} />;
});

export default Link;
