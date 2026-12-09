import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AwsAccount = {
  /** The unique identifier for the Amazon Web Services account. */
  accountId?: string;
  /** The unique identifier for the entity that performed the action. */
  principalId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const awsAccountSchema: Schema<AwsAccount> = s.object<AwsAccount>(
  {
    accountId: s.optional(s.string()),
    principalId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
