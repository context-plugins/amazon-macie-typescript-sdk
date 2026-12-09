import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetInvitationsCountResponse = {
  /**
   * The total number of invitations that were received by the account, not including the currently
   * accepted invitation.
   */
  invitationsCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getInvitationsCountResponseSchema: Schema<GetInvitationsCountResponse> =
  s.object<GetInvitationsCountResponse>(
    {
      invitationsCount: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
