import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether to automatically enable automated sensitive data discovery for accounts in the
 * organization. Valid values are: ALL (default), enable it for all existing accounts and new member
 * accounts; NEW, enable it only for new member accounts; and, NONE, don't enable it for any
 * accounts. If you specify NEW or NONE, automated sensitive data discovery continues to be enabled
 * for any existing accounts that it's currently enabled for. To enable or disable it for individual
 * member accounts, specify NEW or NONE, and then enable or disable it for each account by using the
 * BatchUpdateAutomatedDi
 */
export const AutoEnableOrganizationMembersAutomatedDiscoveryConfigurationRequest = {
  All: "ALL",
  New: "NEW",
  None: "NONE",
} as const;
export type AutoEnableOrganizationMembersAutomatedDiscoveryConfigurationRequest =
  | (typeof AutoEnableOrganizationMembersAutomatedDiscoveryConfigurationRequest)[keyof typeof AutoEnableOrganizationMembersAutomatedDiscoveryConfigurationRequest]
  | (string & {});

export const autoEnableOrganizationMembersAutomatedDiscoveryConfigurationRequestSchema: EnumSchema<AutoEnableOrganizationMembersAutomatedDiscoveryConfigurationRequest> =
  s.enumOf<AutoEnableOrganizationMembersAutomatedDiscoveryConfigurationRequest>(
    AutoEnableOrganizationMembersAutomatedDiscoveryConfigurationRequest,
  );
