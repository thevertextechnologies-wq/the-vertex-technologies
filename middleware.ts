// Test geo redirects with `vercel dev`; `?region=ae|ca|us|global` works in both `vercel dev` and `npm run dev`.

type Region = "ae" | "ca" | "us" | "global";

const REGION_PATHS: Record<Region, string> = {
  ae: "/ae",
  ca: "/ca",
  us: "/us",
  global: "/",
};

const REGION_COOKIE = "vx_region";
const COOKIE_MAX_AGE = 60 * 60 * 24 * 365;
const COUNTRY_REGIONS: Record<string, Exclude<Region, "global">> = {
  AE: "ae",
  CA: "ca",
  US: "us",
};

function isRegion(value: string | null): value is Region {
  return value === "ae" || value === "ca" || value === "us" || value === "global";
}

function getRegionCookie(request: Request): string | null {
  const cookies = request.headers.get("cookie");
  if (!cookies) return null;

  const cookie = cookies
    .split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${REGION_COOKIE}=`));

  return cookie ? cookie.slice(REGION_COOKIE.length + 1) : null;
}

function redirect(
  url: URL,
  region: Exclude<Region, "global"> | "global",
  setRegionCookie = false,
  destinationPath?: string,
): Response {
  const destination = new URL(destinationPath ?? REGION_PATHS[region], url.origin);
  const headers = new Headers({
    Location: destination.toString(),
    Vary: "Cookie",
  });
  if (setRegionCookie) {
    headers.append(
      "Set-Cookie",
      `${REGION_COOKIE}=${region}; Path=/; Max-Age=${COOKIE_MAX_AGE}; SameSite=Lax; Secure`,
    );
  }
  return new Response(null, { status: 302, headers });
}

export function handleRegionRequest(request: Request): Response | undefined {
  const url = new URL(request.url);

  const requestedRegion = url.searchParams.get("region");
  if (isRegion(requestedRegion)) {
    if (url.pathname === "/") {
      return redirect(url, requestedRegion, true);
    }
    const cleanUrl = new URL(url.toString());
    cleanUrl.searchParams.delete("region");
    return redirect(url, requestedRegion, true, cleanUrl.pathname + cleanUrl.search);
  }

  if (url.pathname !== "/") return;

  const cookieRegion = getRegionCookie(request);
  if (cookieRegion !== null) {
    if (isRegion(cookieRegion) && cookieRegion !== "global") {
      return redirect(url, cookieRegion);
    }
    return;
  }

  const country = request.headers.get("x-vercel-ip-country")?.toUpperCase();
  const detectedRegion = country ? COUNTRY_REGIONS[country] : undefined;
  if (detectedRegion) return redirect(url, detectedRegion);
}

export const config = {
  matcher: ["/((?!api/|_next/|assets/|.*\\..*).*)"],
};

export default function middleware(request: Request): Response | undefined {
  return handleRegionRequest(request);
}
