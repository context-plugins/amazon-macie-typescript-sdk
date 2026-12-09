import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { invitationSchema, type Invitation } from "./invitation.js";

export type ListInvitationsResponse = {
  /** An array of objects, one for each invitation that was received by the account. */
  invitations?: Invitation[];
  /**
   * The string to use in a subsequent request to get the next page of results in a paginated
   * response. This value is null if there are no additional pages.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listInvitationsResponseSchema: Schema<ListInvitationsResponse> =
  s.object<ListInvitationsResponse>(
    {
      invitations: s.optional(s.array(s.lazy(() => invitationSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
