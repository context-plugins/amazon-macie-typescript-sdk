import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CustomDataIdentifierSummary = {
  /** The Amazon Resource Name (ARN) of the custom data identifier. */
  arn?: string;
  /**
   * The date and time, in UTC and extended ISO 8601 format, when the custom data identifier was
   * created.
   */
  createdAt?: Date;
  /** The custom description of the custom data identifier. */
  description?: string;
  /** The unique identifier for the custom data identifier. */
  id?: string;
  /** The custom name of the custom data identifier. */
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customDataIdentifierSummarySchema: Schema<CustomDataIdentifierSummary> =
  s.object<CustomDataIdentifierSummary>(
    {
      arn: s.optional(s.string()),
      createdAt: s.optional(s.dateTime()),
      description: s.optional(s.string()),
      id: s.optional(s.string()),
      name: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
