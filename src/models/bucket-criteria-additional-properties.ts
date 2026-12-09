import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BucketCriteriaAdditionalProperties = {
  /**
   * The value for the property matches (equals) the specified value. If you specify multiple
   * values, Amazon Macie uses OR logic to join the values.
   */
  eq?: string[];
  /** The value for the property is greater than the specified value. */
  gt?: number;
  /** The value for the property is greater than or equal to the specified value. */
  gte?: number;
  /** The value for the property is less than the specified value. */
  lt?: number;
  /** The value for the property is less than or equal to the specified value. */
  lte?: number;
  /**
   * The value for the property doesn't match (doesn't equal) the specified value. If you specify
   * multiple values, Amazon Macie uses OR logic to join the values.
   */
  neq?: string[];
  /** The name of the bucket begins with the specified value. */
  prefix?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bucketCriteriaAdditionalPropertiesSchema: Schema<BucketCriteriaAdditionalProperties> =
  s.object<BucketCriteriaAdditionalProperties>(
    {
      eq: s.optional(s.array(s.string())),
      gt: s.optional(s.int()),
      gte: s.optional(s.int()),
      lt: s.optional(s.int()),
      lte: s.optional(s.int()),
      neq: s.optional(s.array(s.string())),
      prefix: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
