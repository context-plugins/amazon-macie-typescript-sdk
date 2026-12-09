import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether any recurring jobs are configured to analyze objects in the bucket. Possible
 * values are: TRUE - The bucket is explicitly included in the bucket definition
 * (S3BucketDefinitionForJob) for one or more recurring jobs or the bucket matches the bucket
 * criteria (S3BucketCriteriaForJob) for one or more recurring jobs. At least one of those jobs has
 * a status other than CANCELLED. FALSE - The bucket isn't explicitly included in the bucket
 * definition (S3BucketDefinitionForJob) for any recurring jobs, the bucket doesn't match the bucket
 * criteria (S3BucketCriteriaForJob) for any recurring
 */
export const IsMonitoredByJob = {
  True: "TRUE",
  False: "FALSE",
  Unknown: "UNKNOWN",
} as const;
export type IsMonitoredByJob = (typeof IsMonitoredByJob)[keyof typeof IsMonitoredByJob] | (string & {});

export const isMonitoredByJobSchema: EnumSchema<IsMonitoredByJob> =
  s.enumOf<IsMonitoredByJob>(IsMonitoredByJob);
