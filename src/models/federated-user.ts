import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sessionContextSchema, type SessionContext } from "./session-context.js";

export type FederatedUser = {
  /** The Amazon Web Services access key ID that identifies the credentials. */
  accessKeyId?: string;
  /**
   * The unique identifier for the Amazon Web Services account that owns the entity that was used to
   * get the credentials.
   */
  accountId?: string;
  /** The Amazon Resource Name (ARN) of the entity that was used to get the credentials. */
  arn?: string;
  /** The unique identifier for the entity that was used to get the credentials. */
  principalId?: string;
  sessionContext?: SessionContext;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const federatedUserSchema: Schema<FederatedUser> = s.object<FederatedUser>(
  {
    accessKeyId: s.optional(s.string()),
    accountId: s.optional(s.string()),
    arn: s.optional(s.string()),
    principalId: s.optional(s.string()),
    sessionContext: s.optional(s.lazy(() => sessionContextSchema)),
  },
  { additionalProperties: s.json() },
);
