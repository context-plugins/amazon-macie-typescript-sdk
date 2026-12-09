import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SessionIssuer = {
  /**
   * The unique identifier for the Amazon Web Services account that owns the entity that was used to
   * get the credentials.
   */
  accountId?: string;
  /**
   * The Amazon Resource Name (ARN) of the source account, Identity and Access Management (IAM)
   * user, or role that was used to get the credentials.
   */
  arn?: string;
  /** The unique identifier for the entity that was used to get the credentials. */
  principalId?: string;
  /** The source of the temporary security credentials, such as Root, IAMUser, or Role. */
  type?: string;
  /**
   * The name or alias of the user or role that issued the session. This value is null if the
   * credentials were obtained from a root account that doesn't have an alias.
   */
  userName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sessionIssuerSchema: Schema<SessionIssuer> = s.object<SessionIssuer>(
  {
    accountId: s.optional(s.string()),
    arn: s.optional(s.string()),
    principalId: s.optional(s.string()),
    type: s.optional(s.string()),
    userName: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
