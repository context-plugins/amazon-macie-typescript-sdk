import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The severity to assign to a finding: if the number of occurrences is greater than or equal to the
 * specified threshold (occurrencesThreshold); and, if applicable, the number of occurrences is less
 * than the threshold for the next consecutive severity level for the custom data identifier, moving
 * from LOW to HIGH.
 */
export const Severity = {
  Low: "LOW",
  Medium: "MEDIUM",
  High: "HIGH",
} as const;
export type Severity = (typeof Severity)[keyof typeof Severity] | (string & {});

export const severitySchema: EnumSchema<Severity> = s.enumOf<Severity>(Severity);
