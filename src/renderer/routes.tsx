/**
 * Simple route identifiers.
 * No routing framework required.
 * Keeps navigation intent explicit.
 */

export type AppRoute =
  | "PORTFOLIO"
  | "LOANS"
  | "REPORTS"
  | "ESG";

export const ROUTES: Record<AppRoute, AppRoute> = {
  PORTFOLIO: "PORTFOLIO",
  LOANS: "LOANS",
  REPORTS: "REPORTS",
  ESG: "ESG"
};
