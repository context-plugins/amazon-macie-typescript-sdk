import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the relationship between the account that sent the invitation and the account that
 * received the invitation.
 */
export const RelationshipStatus = {
  Enabled: "Enabled",
  Paused: "Paused",
  Invited: "Invited",
  Created: "Created",
  Removed: "Removed",
  Resigned: "Resigned",
  EmailVerificationInProgress: "EmailVerificationInProgress",
  EmailVerificationFailed: "EmailVerificationFailed",
  RegionDisabled: "RegionDisabled",
  AccountSuspended: "AccountSuspended",
} as const;
export type RelationshipStatus = (typeof RelationshipStatus)[keyof typeof RelationshipStatus] | (string & {});

export const relationshipStatusSchema: EnumSchema<RelationshipStatus> =
  s.enumOf<RelationshipStatus>(RelationshipStatus);
