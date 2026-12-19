import { readFileSync } from "node:fs";
import type { IncomingMessage, ServerResponse } from "node:http";
import path from "node:path";
import { defineConfig, loadEnv, type ViteDevServer, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { TanStackRouterVite } from "@tanstack/router-plugin/vite";
import tsconfigPaths from "vite-tsconfig-paths";
import { renderHtmlWithSeo } from "./src/seo/head";

function readRequestBody(req: IncomingMessage): Promise<string> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    req.on("data", (chunk) => chunks.push(Buffer.from(chunk)));
    req.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
    req.on("error", reject);
  });
}

function createVercelResponse(res: ServerResponse) {
  return {
    status(code: number) {
      res.statusCode = code;
      return this;
    },
    json(data: unknown) {
      if (!res.headersSent) {
        res.setHeader("Content-Type", "application/json");
      }
      res.end(JSON.stringify(data));
    },
  };
}

/** Dev-only: run Vercel serverless handlers so forms work on `npm run dev` (port 5173). */
function vercelApiDevMiddleware(): Plugin {
  return {
    name: "vercel-api-dev",
    configureServer(server: ViteDevServer) {
      const env = loadEnv("development", process.cwd(), "");
      for (const [key, value] of Object.entries(env)) {
        if (process.env[key] === undefined) {
          process.env[key] = value;
        }
      }

      server.middlewares.use(async (req: any, res: any, next: any) => {
        const requestPath = req.url?.split("?")[0];
        if (requestPath?.startsWith("/api/v1/") || requestPath?.startsWith("/api/cron/")) {
          try {
            const mod = await server.ssrLoadModule("/server/node-adapter.ts");
            await mod.handleNodeRequest(req, res);
          } catch (error) {
            console.error("[dev] workspace API error:", error);
            if (!res.headersSent) {
              res.statusCode = 500;
              res.setHeader("Content-Type", "application/json");
              res.end(JSON.stringify({ error: "Dev API handler failed" }));
            }
          }
          return;
        }
        if (requestPath !== "/api/send-email") {
          next();
          return;
        }

        try {
          const mod = await server.ssrLoadModule("/api/send-email.ts");
          const handler = mod.default as (
            req: IncomingMessage & { body?: unknown },
            res: ReturnType<typeof createVercelResponse>,
          ) => Promise<void>;

          let body: unknown = undefined;
          if (req.method === "POST") {
            const raw = await readRequestBody(req);
            body = raw ? JSON.parse(raw) : undefined;
          }

          const vercelReq = Object.assign(req, { body });
          await handler(vercelReq, createVercelResponse(res));
        } catch (error) {
          console.error("[dev] /api/send-email error:", error);
          if (!res.headersSent) {
            res.statusCode = 500;
            res.setHeader("Content-Type", "application/json");
            res.end(JSON.stringify({ error: "Dev API handler failed", code: "dev_handler_error" }));
          }
        }
      });
    },
  };
}

function regionOverrideDevMiddleware(): Plugin {
  return {
    name: "region-override-dev",
    configureServer(server: ViteDevServer) {
      server.middlewares.use((req, res, next) => {
        if (req.method !== "GET" || !req.url) {
          next();
          return;
        }

        const requestUrl = new URL(req.url, `http://${req.headers.host ?? "localhost"}`);
        if (requestUrl.pathname !== "/") {
          next();
          return;
        }

        void (async () => {
          try {
            const mod = (await server.ssrLoadModule("/middleware.ts")) as {
              handleRegionRequest: (request: Request) => Response | undefined;
            };
            const cookieHeader = req.headers.cookie;
            const request = new Request(requestUrl, {
              headers: {
                cookie: Array.isArray(cookieHeader) ? cookieHeader.join("; ") : (cookieHeader ?? ""),
              },
            });
            const response = mod.handleRegionRequest(request);

            if (!response) {
              next();
              return;
            }

            res.statusCode = response.status;
            response.headers.forEach((value, name) => res.setHeader(name, value));
            res.end();
          } catch (error) {
            console.error("[dev] region override middleware error:", error);
            if (!res.headersSent) {
              res.statusCode = 500;
              res.end("Region override middleware failed");
            }
          }
        })();
      });
    },
  };
}

/** Private workspace paths (served by portal.html). Keep in sync with src/portal/router.tsx and vercel.json. */
const WORKSPACE_PREFIXES = [
  "/login", "/forgot-password", "/reset-password", "/change-password", "/verify-email", "/accept-invitation",
  "/dashboard", "/shifts", "/attendance", "/people", "/insights", "/academy", "/connect",
  "/pulse", "/automations", "/settings", "/tasks", "/chat", "/tickets",
];
const isWorkspacePath = (p: string) => WORKSPACE_PREFIXES.some((x) => p === x || p.startsWith(`${x}/`));

function seoDevMiddleware(): Plugin {
  return {
    name: "seo-dev-routes",
    configureServer(server: ViteDevServer) {
      server.middlewares.use(async (req: any, res: any, next: any) => {
        if (!req.url || req.method !== "GET") {
          next();
          return;
        }

        const requestPath = req.url.split("?")[0];
        const isAssetRequest = requestPath.includes(".") || requestPath.startsWith("/@") || requestPath.startsWith("/api/");
        if (isAssetRequest) {
          next();
          return;
        }

        const normalizedPath = requestPath === "/" ? "/" : requestPath.replace(/\/+$/, "") || "/";

        if (isWorkspacePath(normalizedPath)) {
          const portalHtml = readFileSync(path.resolve(process.cwd(), "portal.html"), "utf8");
          res.statusCode = 200;
          res.setHeader("Content-Type", "text/html");
          res.end(await server.transformIndexHtml(req.url, portalHtml));
          return;
        }
        const indexHtml = readFileSync(path.resolve(process.cwd(), "index.html"), "utf8");
        const transformed = await server.transformIndexHtml(req.url, indexHtml);
        const html = renderHtmlWithSeo(transformed, normalizedPath);

        res.statusCode = 200;
        res.setHeader("Content-Type", "text/html");
        res.end(html);
      });
    },
  };
}

export default defineConfig({
  build: {
    rollupOptions: {
      // Two apps: the public site (index.html) and the private workspace (portal.html).
      input: {
        main: path.resolve(process.cwd(), "index.html"),
        portal: path.resolve(process.cwd(), "portal.html"),
      },
    },
  },
  plugins: [
    vercelApiDevMiddleware(),
    regionOverrideDevMiddleware(),
    seoDevMiddleware(),
    TanStackRouterVite({ routesDirectory: "./src/routes", generatedRouteTree: "./src/routeTree.gen.ts" }),
    react(),
    tailwindcss(),
    tsconfigPaths(),
  ],
});