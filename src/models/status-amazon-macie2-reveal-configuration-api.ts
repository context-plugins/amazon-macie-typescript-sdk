import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the configuration for the Amazon Macie account. In a response, possible values are:
 * ENABLED, the configuration is currently enabled for the account; and, DISABLED, the configuration
 * is currently disabled for the account. In a request, valid values are: ENABLED, enable the
 * configuration for the account; and, DISABLED, disable the configuration for the account. If you
 * disable the configuration, you also permanently delete current settings that specify how to
 * access affected S3 objects. If your current access method is ASSUME_ROLE, Macie also deletes the
 * external ID and role name cu
 */
export const StatusAmazonMacie2RevealConfigurationApi = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type StatusAmazonMacie2RevealConfigurationApi =
  | (typeof StatusAmazonMacie2RevealConfigurationApi)[keyof typeof StatusAmazonMacie2RevealConfigurationApi]
  | (string & {});

export const statusAmazonMacie2RevealConfigurationApiSchema: EnumSchema<StatusAmazonMacie2RevealConfigurationApi> =
  s.enumOf<StatusAmazonMacie2RevealConfigurationApi>(StatusAmazonMacie2RevealConfigurationApi);
