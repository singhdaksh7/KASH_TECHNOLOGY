import type { Project } from "@/data/approved-projects";

/** Plain-language, truthful maturity label for each project status. */
export const STATUS_LABEL: Record<Project["statusType"], string> = {
  "REAL PROJECT": "Live",
  STAGING: "In staging",
  PROTOTYPE: "Prototype",
  "IN DEVELOPMENT": "In development",
  CONCEPT: "Concept",
};
