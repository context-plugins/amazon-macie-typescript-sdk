import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { isDefinedInJobSchema, type IsDefinedInJob } from "./is-defined-in-job.js";
import { isMonitoredByJobSchema, type IsMonitoredByJob } from "./is-monitored-by-job.js";

export type JobDetails = {
  /**
   * Specifies whether any one-time or recurring jobs are configured to analyze objects in the
   * bucket. Possible values are: TRUE - The bucket is explicitly included in the bucket definition
   * (S3BucketDefinitionForJob) for one or more jobs and at least one of those jobs has a status
   * other than CANCELLED. Or the bucket matched the bucket criteria (S3BucketCriteriaForJob) for at
   * least one job that previously ran. FALSE - The bucket isn't explicitly included in the bucket
   * definition (S3BucketDefinitionForJob) for any jobs, all the jobs that explicitly include the
   * bucket in their bucket definitions have
   */
  isDefinedInJob?: IsDefinedInJob;
  /**
   * Specifies whether any recurring jobs are configured to analyze objects in the bucket. Possible
   * values are: TRUE - The bucket is explicitly included in the bucket definition
   * (S3BucketDefinitionForJob) for one or more recurring jobs or the bucket matches the bucket
   * criteria (S3BucketCriteriaForJob) for one or more recurring jobs. At least one of those jobs
   * has a status other than CANCELLED. FALSE - The bucket isn't explicitly included in the bucket
   * definition (S3BucketDefinitionForJob) for any recurring jobs, the bucket doesn't match the
   * bucket criteria (S3BucketCriteriaForJob) for any recurring
   */
  isMonitoredByJob?: IsMonitoredByJob;
  /**
   * The unique identifier for the job that ran most recently and is configured to analyze objects
   * in the bucket, either the latest run of a recurring job or the only run of a one-time job. This
   * value is typically null if the value for the isDefinedInJob property is FALSE or UNKNOWN.
   */
  lastJobId?: string;
  /**
   * The date and time, in UTC and extended ISO 8601 format, when the job (lastJobId) started. If
   * the job is a recurring job, this value indicates when the most recent run started. This value
   * is typically null if the value for the isDefinedInJob property is FALSE or UNKNOWN.
   */
  lastJobRunTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobDetailsSchema: Schema<JobDetails> = s.object<JobDetails>(
  {
    isDefinedInJob: s.optional(s.lazy(() => isDefinedInJobSchema)),
    isMonitoredByJob: s.optional(s.lazy(() => isMonitoredByJobSchema)),
    lastJobId: s.optional(s.string()),
    lastJobRunTime: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
