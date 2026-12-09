import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of automated sensitive data discovery for the account. Possible values are:
 * ENABLED, perform automated sensitive data discovery activities for the account; and, DISABLED,
 * don't perform automated sensitive data discovery activities for the account.
 */
export const StatusAmazonMacie2AutomatedDiscoveryApi = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type StatusAmazonMacie2AutomatedDiscoveryApi =
  | (typeof StatusAmazonMacie2AutomatedDiscoveryApi)[keyof typeof StatusAmazonMacie2AutomatedDiscoveryApi]
  | (string & {});

export const statusAmazonMacie2AutomatedDiscoveryApiSchema: EnumSchema<StatusAmazonMacie2AutomatedDiscoveryApi> =
  s.enumOf<StatusAmazonMacie2AutomatedDiscoveryApi>(StatusAmazonMacie2AutomatedDiscoveryApi);
