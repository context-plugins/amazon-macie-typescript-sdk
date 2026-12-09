import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether automated sensitive data discovery is currently configured to analyze objects
 * in the bucket. Possible values are: MONITORED, the bucket is included in analyses; and,
 * NOT_MONITORED, the bucket is excluded from analyses. If automated sensitive data discovery is
 * disabled for your account, this value is NOT_MONITORED.
 */
export const AutomatedDiscoveryMonitoringStatus = {
  Monitored: "MONITORED",
  NotMonitored: "NOT_MONITORED",
} as const;
export type AutomatedDiscoveryMonitoringStatus =
  | (typeof AutomatedDiscoveryMonitoringStatus)[keyof typeof AutomatedDiscoveryMonitoringStatus]
  | (string & {});

export const automatedDiscoveryMonitoringStatusSchema: EnumSchema<AutomatedDiscoveryMonitoringStatus> =
  s.enumOf<AutomatedDiscoveryMonitoringStatus>(AutomatedDiscoveryMonitoringStatus);
