import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  autoEnableOrganizationMembersAutomatedDiscoveryConfigurationRequestSchema,
  type AutoEnableOrganizationMembersAutomatedDiscoveryConfigurationRequest,
} from "./auto-enable-organization-members-automated-discovery-configuration-request.js";
import {
  statusAutomatedDiscoveryConfigurationRequestSchema,
  type StatusAutomatedDiscoveryConfigurationRequest,
} from "./status-automated-discovery-configuration-request.js";

export type AutomatedDiscoveryConfigurationRequest = {
  /**
   * Specifies whether to automatically enable automated sensitive data discovery for accounts in
   * the organization. Valid values are: ALL (default), enable it for all existing accounts and new
   * member accounts; NEW, enable it only for new member accounts; and, NONE, don't enable it for
   * any accounts. If you specify NEW or NONE, automated sensitive data discovery continues to be
   * enabled for any existing accounts that it's currently enabled for. To enable or disable it for
   * individual member accounts, specify NEW or NONE, and then enable or disable it for each account
   * by using the BatchUpdateAutomatedDi
   */
  autoEnableOrganizationMembers?: AutoEnableOrganizationMembersAutomatedDiscoveryConfigurationRequest;
  /**
   * The new status of automated sensitive data discovery for the organization or account. Valid
   * values are: ENABLED, start or resume all automated sensitive data discovery activities; and,
   * DISABLED, stop performing all automated sensitive data discovery activities. If you specify
   * DISABLED for an administrator account, you also disable automated sensitive data discovery for
   * all member accounts in the organization.
   */
  status: StatusAutomatedDiscoveryConfigurationRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedDiscoveryConfigurationRequestSchema: Schema<AutomatedDiscoveryConfigurationRequest> =
  s.object<AutomatedDiscoveryConfigurationRequest>(
    {
      autoEnableOrganizationMembers: s.optional(
        s.lazy(() => autoEnableOrganizationMembersAutomatedDiscoveryConfigurationRequestSchema),
      ),
      status: statusAutomatedDiscoveryConfigurationRequestSchema,
    },
    { additionalProperties: s.json() },
  );
