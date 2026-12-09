import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DetectedDataDetails = {
  /**
   * An occurrence of the specified type of sensitive data. Each occurrence contains 1-128
   * characters.
   */
  value: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const detectedDataDetailsSchema: Schema<DetectedDataDetails> = s.object<DetectedDataDetails>(
  {
    value: s.string(),
  },
  { additionalProperties: s.json() },
);
