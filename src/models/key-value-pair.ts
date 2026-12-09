import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type KeyValuePair = {
  /**
   * One part of a key-value pair that comprises a tag. A tag key is a general label that acts as a
   * category for more specific tag values.
   */
  key?: string;
  /**
   * One part of a key-value pair that comprises a tag. A tag value acts as a descriptor for a tag
   * key. A tag value can be an empty string.
   */
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const keyValuePairSchema: Schema<KeyValuePair> = s.object<KeyValuePair>(
  {
    key: s.optional(s.string()),
    value: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
