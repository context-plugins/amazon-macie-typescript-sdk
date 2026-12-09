import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies how Amazon Macie found the sensitive data that produced the finding. Possible values
 * are: SENSITIVE_DATA_DISCOVERY_JOB, for a classification job; and,
 * AUTOMATED_SENSITIVE_DATA_DISCOVERY, for automated sensitive data discovery.
 */
export const OriginType = {
  SensitiveDataDiscoveryJob: "SENSITIVE_DATA_DISCOVERY_JOB",
  AutomatedSensitiveDataDiscovery: "AUTOMATED_SENSITIVE_DATA_DISCOVERY",
} as const;
export type OriginType = (typeof OriginType)[keyof typeof OriginType] | (string & {});

export const originTypeSchema: EnumSchema<OriginType> = s.enumOf<OriginType>(OriginType);
