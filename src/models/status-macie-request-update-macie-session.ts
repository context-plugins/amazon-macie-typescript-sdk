import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies a new status for the account. Valid values are: ENABLED, resume all Amazon Macie
 * activities for the account; and, PAUSED, suspend all Macie activities for the account.
 */
export const StatusMacieRequestUpdateMacieSession = {
  Paused: "PAUSED",
  Enabled: "ENABLED",
} as const;
export type StatusMacieRequestUpdateMacieSession =
  | (typeof StatusMacieRequestUpdateMacieSession)[keyof typeof StatusMacieRequestUpdateMacieSession]
  | (string & {});

export const statusMacieRequestUpdateMacieSessionSchema: EnumSchema<StatusMacieRequestUpdateMacieSession> =
  s.enumOf<StatusMacieRequestUpdateMacieSession>(StatusMacieRequestUpdateMacieSession);
