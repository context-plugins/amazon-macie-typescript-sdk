import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AllowListSummary = {
  /** The Amazon Resource Name (ARN) of the allow list. */
  arn?: string;
  /**
   * The date and time, in UTC and extended ISO 8601 format, when the allow list was created in
   * Amazon Macie.
   */
  createdAt?: Date;
  /** The custom description of the allow list. */
  description?: string;
  /** The unique identifier for the allow list. */
  id?: string;
  /** The custom name of the allow list. */
  name?: string;
  /**
   * The date and time, in UTC and extended ISO 8601 format, when the allow list's settings were
   * most recently changed in Amazon Macie.
   */
  updatedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const allowListSummarySchema: Schema<AllowListSummary> = s.object<AllowListSummary>(
  {
    arn: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
    description: s.optional(s.string()),
    id: s.optional(s.string()),
    name: s.optional(s.string()),
    updatedAt: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
