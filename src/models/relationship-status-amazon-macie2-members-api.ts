import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the relationship between the account and the administrator account. */
export const RelationshipStatusAmazonMacie2MembersApi = {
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
export type RelationshipStatusAmazonMacie2MembersApi =
  | (typeof RelationshipStatusAmazonMacie2MembersApi)[keyof typeof RelationshipStatusAmazonMacie2MembersApi]
  | (string & {});

export const relationshipStatusAmazonMacie2MembersApiSchema: EnumSchema<RelationshipStatusAmazonMacie2MembersApi> =
  s.enumOf<RelationshipStatusAmazonMacie2MembersApi>(RelationshipStatusAmazonMacie2MembersApi);
