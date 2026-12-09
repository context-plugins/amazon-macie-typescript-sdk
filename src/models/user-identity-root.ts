import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UserIdentityRoot = {
  /** The unique identifier for the Amazon Web Services account. */
  accountId?: string;
  /**
   * The Amazon Resource Name (ARN) of the principal that performed the action. The last section of
   * the ARN contains the name of the user or role that performed the action.
   */
  arn?: string;
  /** The unique identifier for the entity that performed the action. */
  principalId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const userIdentityRootSchema: Schema<UserIdentityRoot> = s.object<UserIdentityRoot>(
  {
    accountId: s.optional(s.string()),
    arn: s.optional(s.string()),
    principalId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
