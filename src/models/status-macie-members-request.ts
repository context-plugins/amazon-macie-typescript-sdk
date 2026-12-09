import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies the new status for the account. Valid values are: ENABLED, resume all Amazon Macie
 * activities for the account; and, PAUSED, suspend all Macie activities for the account.
 */
export const StatusMacieMembersRequest = {
  Paused: "PAUSED",
  Enabled: "ENABLED",
} as const;
export type StatusMacieMembersRequest =
  | (typeof StatusMacieMembersRequest)[keyof typeof StatusMacieMembersRequest]
  | (string & {});

export const statusMacieMembersRequestSchema: EnumSchema<StatusMacieMembersRequest> =
  s.enumOf<StatusMacieMembersRequest>(StatusMacieMembersRequest);
