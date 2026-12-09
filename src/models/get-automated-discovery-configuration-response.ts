import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  autoEnableOrganizationMembersSchema,
  type AutoEnableOrganizationMembers,
} from "./auto-enable-organization-members.js";
import {
  statusGetAutomatedDiscoveryConfigurationResponseSchema,
  type StatusGetAutomatedDiscoveryConfigurationResponse,
} from "./status-get-automated-discovery-configuration-response.js";

export type GetAutomatedDiscoveryConfigurationResponse = {
  /**
   * Specifies whether automated sensitive data discovery is enabled automatically for accounts in
   * the organization. Possible values are: ALL, enable it for all existing accounts and new member
   * accounts; NEW, enable it only for new member accounts; and, NONE, don't enable it for any
   * accounts.
   */
  autoEnableOrganizationMembers?: AutoEnableOrganizationMembers;
  /**
   * The unique identifier for the classification scope that's used when performing automated
   * sensitive data discovery. The classification scope specifies S3 buckets to exclude from
   * analyses.
   */
  classificationScopeId?: string;
  /**
   * The date and time, in UTC and extended ISO 8601 format, when automated sensitive data discovery
   * was most recently disabled. This value is null if automated sensitive data discovery is
   * currently enabled.
   */
  disabledAt?: Date;
  /**
   * The date and time, in UTC and extended ISO 8601 format, when automated sensitive data discovery
   * was initially enabled. This value is null if automated sensitive data discovery has never been
   * enabled.
   */
  firstEnabledAt?: Date;
  /**
   * The date and time, in UTC and extended ISO 8601 format, when the configuration settings or
   * status of automated sensitive data discovery was most recently changed.
   */
  lastUpdatedAt?: Date;
  /**
   * The unique identifier for the sensitivity inspection template that's used when performing
   * automated sensitive data discovery. The template specifies which allow lists, custom data
   * identifiers, and managed data identifiers to use when analyzing data.
   */
  sensitivityInspectionTemplateId?: string;
  /**
   * The current status of automated sensitive data discovery for the organization or account.
   * Possible values are: ENABLED, use the specified settings to perform automated sensitive data
   * discovery activities; and, DISABLED, don't perform automated sensitive data discovery
   * activities.
   */
  status?: StatusGetAutomatedDiscoveryConfigurationResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAutomatedDiscoveryConfigurationResponseSchema: Schema<GetAutomatedDiscoveryConfigurationResponse> =
  s.object<GetAutomatedDiscoveryConfigurationResponse>(
    {
      autoEnableOrganizationMembers: s.optional(s.lazy(() => autoEnableOrganizationMembersSchema)),
      classificationScopeId: s.optional(s.string()),
      disabledAt: s.optional(s.dateTime()),
      firstEnabledAt: s.optional(s.dateTime()),
      lastUpdatedAt: s.optional(s.dateTime()),
      sensitivityInspectionTemplateId: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusGetAutomatedDiscoveryConfigurationResponseSchema)),
    },
    { additionalProperties: s.json() },
  );
