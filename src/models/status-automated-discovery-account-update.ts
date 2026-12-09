import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The new status of automated sensitive data discovery for the account. Valid values are: ENABLED,
 * perform automated sensitive data discovery activities for the account; and, DISABLED, don't
 * perform automated sensitive data discovery activities for the account.
 */
export const StatusAutomatedDiscoveryAccountUpdate = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type StatusAutomatedDiscoveryAccountUpdate =
  | (typeof StatusAutomatedDiscoveryAccountUpdate)[keyof typeof StatusAutomatedDiscoveryAccountUpdate]
  | (string & {});

export const statusAutomatedDiscoveryAccountUpdateSchema: EnumSchema<StatusAutomatedDiscoveryAccountUpdate> =
  s.enumOf<StatusAutomatedDiscoveryAccountUpdate>(StatusAutomatedDiscoveryAccountUpdate);
