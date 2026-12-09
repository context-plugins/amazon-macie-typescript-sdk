import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SearchResourcesTagCriterionPair = {
  /** The value for the tag key to use in the condition. */
  key?: string;
  /** The tag value to use in the condition. */
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchResourcesTagCriterionPairSchema: Schema<SearchResourcesTagCriterionPair> =
  s.object<SearchResourcesTagCriterionPair>(
    {
      key: s.optional(s.string()),
      value: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
