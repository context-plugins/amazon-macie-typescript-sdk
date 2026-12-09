import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TestCustomDataIdentifierResponse = {
  /**
   * The number of occurrences of sample text that matched the criteria specified by the custom data
   * identifier.
   */
  matchCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const testCustomDataIdentifierResponseSchema: Schema<TestCustomDataIdentifierResponse> =
  s.object<TestCustomDataIdentifierResponse>(
    {
      matchCount: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
