import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { occurrencesSchema, type Occurrences } from "./occurrences.js";

export type CustomDetection = {
  /** The unique identifier for the custom data identifier. */
  arn?: string;
  /**
   * The total number of occurrences of the sensitive data that the custom data identifier detected.
   */
  count?: number;
  /** The name of the custom data identifier. */
  name?: string;
  occurrences?: Occurrences;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customDetectionSchema: Schema<CustomDetection> = s.object<CustomDetection>(
  {
    arn: s.optional(s.string()),
    count: s.optional(s.int()),
    name: s.optional(s.string()),
    occurrences: s.optional(s.lazy(() => occurrencesSchema)),
  },
  { additionalProperties: s.json() },
);
