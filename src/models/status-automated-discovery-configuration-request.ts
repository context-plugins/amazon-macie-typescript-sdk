import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The new status of automated sensitive data discovery for the organization or account. Valid
 * values are: ENABLED, start or resume all automated sensitive data discovery activities; and,
 * DISABLED, stop performing all automated sensitive data discovery activities. If you specify
 * DISABLED for an administrator account, you also disable automated sensitive data discovery for
 * all member accounts in the organization.
 */
export const StatusAutomatedDiscoveryConfigurationRequest = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type StatusAutomatedDiscoveryConfigurationRequest =
  | (typeof StatusAutomatedDiscoveryConfigurationRequest)[keyof typeof StatusAutomatedDiscoveryConfigurationRequest]
  | (string & {});

export const statusAutomatedDiscoveryConfigurationRequestSchema: EnumSchema<StatusAutomatedDiscoveryConfigurationRequest> =
  s.enumOf<StatusAutomatedDiscoveryConfigurationRequest>(StatusAutomatedDiscoveryConfigurationRequest);
