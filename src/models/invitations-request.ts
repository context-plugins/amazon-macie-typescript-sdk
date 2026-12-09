import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InvitationsRequest = {
  /**
   * An array that lists Amazon Web Services account IDs, one for each account to send the
   * invitation to.
   */
  accountIds: string[];
  /**
   * Specifies whether to send the invitation as an email message. If this value is false, Amazon
   * Macie sends the invitation (as an email message) to the email address that you specified for
   * the recipient's account when you associated the account with your account. The default value is
   * false.
   */
  disableEmailNotification?: boolean;
  /**
   * Custom text to include in the email message that contains the invitation. The text can contain
   * as many as 80 alphanumeric characters.
   */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invitationsRequestSchema: Schema<InvitationsRequest> = s.object<InvitationsRequest>(
  {
    accountIds: s.array(s.string()),
    disableEmailNotification: s.optional(s.boolean()),
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
