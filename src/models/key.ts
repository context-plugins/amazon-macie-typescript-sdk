import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The property to use in the condition. */
export const Key = {
  AccountId: "ACCOUNT_ID",
  S3BucketName: "S3_BUCKET_NAME",
  S3BucketEffectivePermission: "S3_BUCKET_EFFECTIVE_PERMISSION",
  S3BucketSharedAccess: "S3_BUCKET_SHARED_ACCESS",
  AutomatedDiscoveryMonitoringStatus: "AUTOMATED_DISCOVERY_MONITORING_STATUS",
} as const;
export type Key = (typeof Key)[keyof typeof Key] | (string & {});

export const keySchema: EnumSchema<Key> = s.enumOf<Key>(Key);
