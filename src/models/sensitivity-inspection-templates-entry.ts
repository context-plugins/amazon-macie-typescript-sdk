import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SensitivityInspectionTemplatesEntry = {
  /** The unique identifier for the sensitivity inspection template. */
  id?: string;
  /** The name of the sensitivity inspection template: automated-sensitive-data-discovery. */
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sensitivityInspectionTemplatesEntrySchema: Schema<SensitivityInspectionTemplatesEntry> =
  s.object<SensitivityInspectionTemplatesEntry>(
    {
      id: s.optional(s.string()),
      name: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
