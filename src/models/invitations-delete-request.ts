import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InvitationsDeleteRequest = {
  /**
   * An array that lists Amazon Web Services account IDs, one for each account that sent an
   * invitation to delete.
   */
  accountIds: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invitationsDeleteRequestSchema: Schema<InvitationsDeleteRequest> =
  s.object<InvitationsDeleteRequest>(
    {
      accountIds: s.array(s.string()),
    },
    { additionalProperties: s.json() },
  );
