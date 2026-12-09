import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TagValuePair = {
  /** The value for the tag key to use in the condition. */
  key?: string;
  /**
   * The tag value, associated with the specified tag key (key), to use in the condition. To specify
   * only a tag key for a condition, specify the tag key for the key property and set this value to
   * an empty string.
   */
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tagValuePairSchema: Schema<TagValuePair> = s.object<TagValuePair>(
  {
    key: s.optional(s.string()),
    value: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
