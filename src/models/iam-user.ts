import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IamUser = {
  /**
   * The unique identifier for the Amazon Web Services account that's associated with the IAM user
   * who performed the action.
   */
  accountId?: string;
  /**
   * The Amazon Resource Name (ARN) of the principal that performed the action. The last section of
   * the ARN contains the name of the user who performed the action.
   */
  arn?: string;
  /** The unique identifier for the IAM user who performed the action. */
  principalId?: string;
  /** The username of the IAM user who performed the action. */
  userName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const iamUserSchema: Schema<IamUser> = s.object<IamUser>(
  {
    accountId: s.optional(s.string()),
    arn: s.optional(s.string()),
    principalId: s.optional(s.string()),
    userName: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
