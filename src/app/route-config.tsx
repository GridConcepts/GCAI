import type { RouteObject } from "react-router";
import { GridConceptsHomepage } from "./components/grid-concepts-homepage";
import { AiStateReport } from "./components/ai-state-report";
import { GmLawCaseStudy } from "./components/case-study-gm-law";
import { MetropoleCaseStudy } from "./components/case-study-metropole";
import { OrthodonticsAustraliaCaseStudy } from "./components/case-study-orthodontics-australia";
import { SmbLandingA } from "./components/smb-landing/smb-landing-a";
import { SmbLandingB } from "./components/smb-landing/smb-landing-b";
import { SmbLandingC } from "./components/smb-landing/smb-landing-c";
import { SmbLandingD } from "./components/smb-landing/smb-landing-d";
import { InternalLandingMatrix } from "./components/internal-landing-matrix";
import { NotFound } from "./components/not-found";

// Shared by the browser router (routes.tsx) and the build-time prerender
// (entry-server.tsx), so both always render the same pages.
export const routes: RouteObject[] = [
  { path: "/", Component: GridConceptsHomepage, errorElement: <NotFound /> },
  { path: "/state-of-ai-report", Component: AiStateReport, errorElement: <NotFound /> },
  { path: "/case-studies/gm-law", Component: GmLawCaseStudy, errorElement: <NotFound /> },
  { path: "/case-studies/metropole", Component: MetropoleCaseStudy, errorElement: <NotFound /> },
  { path: "/case-studies/orthodontics-australia", Component: OrthodonticsAustraliaCaseStudy, errorElement: <NotFound /> },
  { path: "/small-business-a", Component: SmbLandingA, errorElement: <NotFound /> },
  { path: "/small-business-b", Component: SmbLandingB, errorElement: <NotFound /> },
  { path: "/small-business-c", Component: SmbLandingC, errorElement: <NotFound /> },
  { path: "/small-business-d", Component: SmbLandingD, errorElement: <NotFound /> },
  { path: "/internal/landing-page-matrix", Component: InternalLandingMatrix, errorElement: <NotFound /> },
  { path: "*", Component: NotFound },
];
