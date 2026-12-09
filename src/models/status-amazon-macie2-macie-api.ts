import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the Amazon Macie account. Possible values are: PAUSED, the account is
 * enabled but all Macie activities are suspended (paused) for the account; and, ENABLED, the
 * account is enabled and all Macie activities are enabled for the account.
 */
export const StatusAmazonMacie2MacieApi = {
  Paused: "PAUSED",
  Enabled: "ENABLED",
} as const;
export type StatusAmazonMacie2MacieApi =
  | (typeof StatusAmazonMacie2MacieApi)[keyof typeof StatusAmazonMacie2MacieApi]
  | (string & {});

export const statusAmazonMacie2MacieApiSchema: EnumSchema<StatusAmazonMacie2MacieApi> =
  s.enumOf<StatusAmazonMacie2MacieApi>(StatusAmazonMacie2MacieApi);
