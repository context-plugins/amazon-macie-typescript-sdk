import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ClassificationScopeSummary = {
  /** The unique identifier for the classification scope. */
  id?: string;
  /** The name of the classification scope: automated-sensitive-data-discovery. */
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const classificationScopeSummarySchema: Schema<ClassificationScopeSummary> =
  s.object<ClassificationScopeSummary>(
    {
      id: s.optional(s.string()),
      name: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
