// Build-time renderer. scripts/prerender.mjs calls render() for each route so
// the full page text ships in the HTML, readable by crawlers that do not run
// JavaScript (GPTBot, ClaudeBot, PerplexityBot and others).
import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { createStaticHandler, createStaticRouter, StaticRouterProvider } from "react-router";
import { routes } from "./app/route-config";

const handler = createStaticHandler(routes);

export async function render(path: string): Promise<string> {
  const context = await handler.query(new Request(`https://gridconcepts.com.au${path}`));
  if (context instanceof Response) throw new Error(`Unexpected redirect while prerendering ${path}`);
  const router = createStaticRouter(handler.dataRoutes, context);
  return renderToString(
    <StrictMode>
      <StaticRouterProvider router={router} context={context} hydrate={false} />
    </StrictMode>,
  );
}
