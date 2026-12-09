import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of automated sensitive data discovery for the organization or account.
 * Possible values are: ENABLED, use the specified settings to perform automated sensitive data
 * discovery activities; and, DISABLED, don't perform automated sensitive data discovery activities.
 */
export const StatusGetAutomatedDiscoveryConfigurationResponse = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type StatusGetAutomatedDiscoveryConfigurationResponse =
  | (typeof StatusGetAutomatedDiscoveryConfigurationResponse)[keyof typeof StatusGetAutomatedDiscoveryConfigurationResponse]
  | (string & {});

export const statusGetAutomatedDiscoveryConfigurationResponseSchema: EnumSchema<StatusGetAutomatedDiscoveryConfigurationResponse> =
  s.enumOf<StatusGetAutomatedDiscoveryConfigurationResponse>(
    StatusGetAutomatedDiscoveryConfigurationResponse,
  );
