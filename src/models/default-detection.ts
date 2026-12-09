import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { occurrencesSchema, type Occurrences } from "./occurrences.js";

export type DefaultDetection = {
  /** The total number of occurrences of the type of sensitive data that was detected. */
  count?: number;
  occurrences?: Occurrences;
  /**
   * The type of sensitive data that was detected. For example, AWS_CREDENTIALS, PHONE_NUMBER, or
   * ADDRESS.
   */
  type?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const defaultDetectionSchema: Schema<DefaultDetection> = s.object<DefaultDetection>(
  {
    count: s.optional(s.int()),
    occurrences: s.optional(s.lazy(() => occurrencesSchema)),
    type: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
