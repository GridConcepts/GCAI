// Renders every app route to static HTML at build time and writes it into the
// page's dist/<path>/index.html (created by vite build + generate-page-meta).
// Without this the HTML is an empty <div id="root">, so crawlers that do not
// run JavaScript (most AI assistants' crawlers) see no page content at all.
// The browser then hydrates the same markup (see src/main.tsx).
import { readFileSync, writeFileSync, existsSync, rmSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { organizationSchema } from "./organization-schema.mjs";

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const DIST = join(ROOT, "dist");
const SSR_DIR = join(ROOT, "dist-ssr");

// Keep in sync with src/app/route-config.tsx.
const paths = [
  "/",
  "/state-of-ai-report",
  "/case-studies/gm-law",
  "/case-studies/metropole",
  "/case-studies/orthodontics-australia",
  "/small-business-a",
  "/small-business-b",
  "/small-business-c",
  "/small-business-d",
  "/internal/landing-page-matrix",
];

const { render } = await import(pathToFileURL(join(SSR_DIR, "entry-server.js")).href);

for (const path of paths) {
  const file = path === "/" ? join(DIST, "index.html") : join(DIST, path.slice(1), "index.html");
  if (!existsSync(file)) throw new Error(`Missing ${file} - run build:site and build:meta first`);
  let html = readFileSync(file, "utf8");
  if (!html.includes('<div id="root"></div>')) throw new Error(`No empty root div in ${file}`);

  const body = await render(path);
  html = html.replace('<div id="root"></div>', () => `<div id="root" data-prerendered="${path}">${body}</div>`);

  if (path === "/") {
    const json = JSON.stringify(organizationSchema).replace(/</g, "\\u003c");
    html = html.replace("</head>", () => `  <script type="application/ld+json">${json}</script>\n  </head>`);
  }

  writeFileSync(file, html);
  console.log(`Prerendered ${path} (${Math.round(body.length / 1024)} KB of HTML)`);
}

rmSync(SSR_DIR, { recursive: true, force: true });
