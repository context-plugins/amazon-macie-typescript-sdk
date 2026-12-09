import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies the new status for the account. To enable Amazon Macie and start all Macie activities
 * for the account, set this value to ENABLED.
 */
export const StatusMacieRequest = {
  Paused: "PAUSED",
  Enabled: "ENABLED",
} as const;
export type StatusMacieRequest = (typeof StatusMacieRequest)[keyof typeof StatusMacieRequest] | (string & {});

export const statusMacieRequestSchema: EnumSchema<StatusMacieRequest> =
  s.enumOf<StatusMacieRequest>(StatusMacieRequest);
