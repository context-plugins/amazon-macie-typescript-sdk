import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BatchGetCustomDataIdentifierSummary = {
  /** The Amazon Resource Name (ARN) of the custom data identifier. */
  arn?: string;
  /**
   * The date and time, in UTC and extended ISO 8601 format, when the custom data identifier was
   * created.
   */
  createdAt?: Date;
  /**
   * Specifies whether the custom data identifier was deleted. If you delete a custom data
   * identifier, Amazon Macie doesn't delete it permanently. Instead, it soft deletes the
   * identifier.
   */
  deleted?: boolean;
  /** The custom description of the custom data identifier. */
  description?: string;
  /** The unique identifier for the custom data identifier. */
  id?: string;
  /** The custom name of the custom data identifier. */
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetCustomDataIdentifierSummarySchema: Schema<BatchGetCustomDataIdentifierSummary> =
  s.object<BatchGetCustomDataIdentifierSummary>(
    {
      arn: s.optional(s.string()),
      createdAt: s.optional(s.dateTime()),
      deleted: s.optional(s.boolean()),
      description: s.optional(s.string()),
      id: s.optional(s.string()),
      name: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
