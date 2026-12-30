import { normalizeRoute } from "./src/routes.js";
import { existsSync } from "node:fs";
import { defineConfig, loadEnv } from "vite";
import handler from "./api/inquiry.js";
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  for (const key of [
    "VITE_LIVE_FORMS","SMTP_HOST","SMTP_USER","SMTP_PASS","SMTP_PORT",
    "INQUIRY_TO_EMAIL",
    "VITE_BUSINESS_EMAIL",
  ])
    if (env[key]) process.env[key] = env[key];
  function redirects(server) {
    server.middlewares.use((req,res,next)=>{
      const [pathname,query]=req.url.split("?"); const target=normalizeRoute(pathname);
      if ((pathname === "/" || target !== pathname.replace(/\/+$/, "")) && (req.method === "GET" || req.method === "HEAD")) { res.statusCode=308;res.setHeader("Location",target+(query?"?"+query:""));res.end();return; }
      next();
    });
  }
  function preview(server) {
    redirects(server);
    server.middlewares.use((req, res, next) => {
      const [path, query] = req.url.split("?");
      if (/^\/(de|en|zh)(\/[a-z0-9-]+)*\/?$/.test(path)) {
        const file = path.replace(/\/$/, "") + "/index.html";
        if (existsSync("dist" + file))
          req.url = file + (query ? "?" + query : "");
      }
      next();
    });
    connect(server);
  }
  function connect(server) {
    server.middlewares.use("/api/inquiry", async (req, res) => {
      res.status = (code) => {
        res.statusCode = code;
        return res;
      };
      res.json = (data) => {
        res.setHeader("Content-Type", "application/json");
        res.end(JSON.stringify(data));
      };
      if (
        req.headers.origin &&
        !["http://", "https://"].some(
          (p) => req.headers.origin === p + req.headers.host,
        )
      )
        return res.status(403).json({ error: "Invalid origin" });
      const data = [];
      let bytes = 0;
      for await (const chunk of req) {
        bytes += chunk.length;
        if (bytes > 4450000)
          return res.status(413).json({ error: "Request too large" });
        data.push(chunk);
      }
      req.body = Buffer.concat(data).toString();
      return handler(req, res);
    });
  }
  return {
    plugins: [
      {
        name: "local-inquiry",
        configureServer(server) { redirects(server); connect(server); },
        configurePreviewServer: preview,
      },
    ],
  };
});
