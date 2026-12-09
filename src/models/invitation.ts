import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { relationshipStatusSchema, type RelationshipStatus } from "./relationship-status.js";

export type Invitation = {
  /** The Amazon Web Services account ID for the account that sent the invitation. */
  accountId?: string;
  /** The unique identifier for the invitation. */
  invitationId?: string;
  /** The date and time, in UTC and extended ISO 8601 format, when the invitation was sent. */
  invitedAt?: Date;
  /**
   * The status of the relationship between the account that sent the invitation and the account
   * that received the invitation.
   */
  relationshipStatus?: RelationshipStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invitationSchema: Schema<Invitation> = s.object<Invitation>(
  {
    accountId: s.optional(s.string()),
    invitationId: s.optional(s.string()),
    invitedAt: s.optional(s.dateTime()),
    relationshipStatus: s.optional(s.lazy(() => relationshipStatusSchema)),
  },
  { additionalProperties: s.json() },
);
