import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { severitySchema, type Severity } from "./severity.js";

export type SeverityLevel = {
  /**
   * The minimum number of occurrences of text that must match the custom data identifier's
   * detection criteria in order to produce a finding with the specified severity (severity).
   */
  occurrencesThreshold: number;
  /**
   * The severity to assign to a finding: if the number of occurrences is greater than or equal to
   * the specified threshold (occurrencesThreshold); and, if applicable, the number of occurrences
   * is less than the threshold for the next consecutive severity level for the custom data
   * identifier, moving from LOW to HIGH.
   */
  severity: Severity;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const severityLevelSchema: Schema<SeverityLevel> = s.object<SeverityLevel>(
  {
    occurrencesThreshold: s.int(),
    severity: severitySchema,
  },
  { additionalProperties: s.json() },
);
