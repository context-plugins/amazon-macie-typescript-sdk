import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The category of the finding. Possible values are: CLASSIFICATION, for a sensitive data finding;
 * and, POLICY, for a policy finding.
 */
export const CategoryFinding = {
  Classification: "CLASSIFICATION",
  Policy: "POLICY",
} as const;
export type CategoryFinding = (typeof CategoryFinding)[keyof typeof CategoryFinding] | (string & {});

export const categoryFindingSchema: EnumSchema<CategoryFinding> = s.enumOf<CategoryFinding>(CategoryFinding);
