import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether any one-time or recurring jobs are configured to analyze objects in the bucket.
 * Possible values are: TRUE - The bucket is explicitly included in the bucket definition
 * (S3BucketDefinitionForJob) for one or more jobs and at least one of those jobs has a status other
 * than CANCELLED. Or the bucket matched the bucket criteria (S3BucketCriteriaForJob) for at least
 * one job that previously ran. FALSE - The bucket isn't explicitly included in the bucket
 * definition (S3BucketDefinitionForJob) for any jobs, all the jobs that explicitly include the
 * bucket in their bucket definitions have
 */
export const IsDefinedInJob = {
  True: "TRUE",
  False: "FALSE",
  Unknown: "UNKNOWN",
} as const;
export type IsDefinedInJob = (typeof IsDefinedInJob)[keyof typeof IsDefinedInJob] | (string & {});

export const isDefinedInJobSchema: EnumSchema<IsDefinedInJob> = s.enumOf<IsDefinedInJob>(IsDefinedInJob);
