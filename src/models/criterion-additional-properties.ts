import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CriterionAdditionalProperties = {
  /**
   * The value for the property matches (equals) the specified value. If you specify multiple
   * values, Macie uses OR logic to join the values.
   */
  eq?: string[];
  /**
   * The value for the property exclusively matches (equals an exact match for) all the specified
   * values. If you specify multiple values, Amazon Macie uses AND logic to join the values. You can
   * use this operator with the following properties: customDataIdentifiers.detections.arn,
   * customDataIdentifiers.detections.name, resourcesAffected.s3Bucket.tags.key,
   * resourcesAffected.s3Bucket.tags.value, resourcesAffected.s3Object.tags.key,
   * resourcesAffected.s3Object.tags.value, sensitiveData.category, and
   * sensitiveData.detections.type.
   */
  eqExactMatch?: string[];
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
   * multiple values, Macie uses OR logic to join the values.
   */
  neq?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const criterionAdditionalPropertiesSchema: Schema<CriterionAdditionalProperties> =
  s.object<CriterionAdditionalProperties>(
    {
      eq: s.optional(s.array(s.string())),
      eqExactMatch: s.optional(s.array(s.string())),
      gt: s.optional(s.int()),
      gte: s.optional(s.int()),
      lt: s.optional(s.int()),
      lte: s.optional(s.int()),
      neq: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
