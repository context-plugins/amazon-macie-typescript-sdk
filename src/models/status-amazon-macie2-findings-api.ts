import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the request to retrieve occurrences of sensitive data reported by the finding.
 * Possible values are: ERROR - An error occurred when Amazon Macie attempted to locate, retrieve,
 * or encrypt the sensitive data. The error value indicates the nature of the error that occurred.
 * PROCESSING - Macie is processing the request. SUCCESS - Macie successfully located, retrieved,
 * and encrypted the sensitive data.
 */
export const StatusAmazonMacie2FindingsApi = {
  Success: "SUCCESS",
  Processing: "PROCESSING",
  Error: "ERROR",
} as const;
export type StatusAmazonMacie2FindingsApi =
  | (typeof StatusAmazonMacie2FindingsApi)[keyof typeof StatusAmazonMacie2FindingsApi]
  | (string & {});

export const statusAmazonMacie2FindingsApiSchema: EnumSchema<StatusAmazonMacie2FindingsApi> =
  s.enumOf<StatusAmazonMacie2FindingsApi>(StatusAmazonMacie2FindingsApi);
