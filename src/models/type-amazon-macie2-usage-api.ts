import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The name of the metric. Possible values are: AUTOMATED_OBJECT_MONITORING, to monitor S3 objects
 * for automated sensitive data discovery; AUTOMATED_SENSITIVE_DATA_DISCOVERY, to analyze S3 objects
 * for automated sensitive data discovery; DATA_INVENTORY_EVALUATION, to monitor S3 buckets; and,
 * SENSITIVE_DATA_DISCOVERY, to run classification jobs.
 */
export const TypeAmazonMacie2UsageApi = {
  DataInventoryEvaluation: "DATA_INVENTORY_EVALUATION",
  SensitiveDataDiscovery: "SENSITIVE_DATA_DISCOVERY",
  AutomatedSensitiveDataDiscovery: "AUTOMATED_SENSITIVE_DATA_DISCOVERY",
  AutomatedObjectMonitoring: "AUTOMATED_OBJECT_MONITORING",
} as const;
export type TypeAmazonMacie2UsageApi =
  | (typeof TypeAmazonMacie2UsageApi)[keyof typeof TypeAmazonMacie2UsageApi]
  | (string & {});

export const typeAmazonMacie2UsageApiSchema: EnumSchema<TypeAmazonMacie2UsageApi> =
  s.enumOf<TypeAmazonMacie2UsageApi>(TypeAmazonMacie2UsageApi);
