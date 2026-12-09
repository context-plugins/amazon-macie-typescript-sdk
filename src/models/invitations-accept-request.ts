import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InvitationsAcceptRequest = {
  /** The Amazon Web Services account ID for the account that sent the invitation. */
  administratorAccountId?: string;
  /** The unique identifier for the invitation to accept. */
  invitationId: string;
  /**
   * (Deprecated) The Amazon Web Services account ID for the account that sent the invitation. This
   * property has been replaced by the administratorAccountId property and is retained only for
   * backward compatibility.
   */
  masterAccount?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invitationsAcceptRequestSchema: Schema<InvitationsAcceptRequest> =
  s.object<InvitationsAcceptRequest>(
    {
      administratorAccountId: s.optional(s.string()),
      invitationId: s.string(),
      masterAccount: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
