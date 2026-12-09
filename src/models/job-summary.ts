import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { jobStatusSchema, type JobStatus } from "./job-status.js";
import { jobTypeJobSummarySchema, type JobTypeJobSummary } from "./job-type-job-summary.js";
import { lastRunErrorStatusSchema, type LastRunErrorStatus } from "./last-run-error-status.js";
import { s3BucketCriteriaForJobSchema, type S3BucketCriteriaForJob } from "./s3-bucket-criteria-for-job.js";
import {
  s3BucketDefinitionForJobSchema,
  type S3BucketDefinitionForJob,
} from "./s3-bucket-definition-for-job.js";
import { userPausedDetailsSchema, type UserPausedDetails } from "./user-paused-details.js";

export type JobSummary = {
  bucketCriteria?: S3BucketCriteriaForJob;
  /**
   * An array of objects, one for each Amazon Web Services account that owns specific S3 buckets for
   * the job to analyze. Each object specifies the account ID for an account and one or more buckets
   * to analyze for that account. A job's definition can contain a bucketDefinitions array or a
   * bucketCriteria object, not both.
   */
  bucketDefinitions?: S3BucketDefinitionForJob[];
  /** The date and time, in UTC and extended ISO 8601 format, when the job was created. */
  createdAt?: Date;
  /** The unique identifier for the job. */
  jobId?: string;
  /**
   * The current status of the job. Possible values are: CANCELLED - You cancelled the job or, if
   * it's a one-time job, you paused the job and didn't resume it within 30 days. COMPLETE - For a
   * one-time job, Amazon Macie finished processing the data specified for the job. This value
   * doesn't apply to recurring jobs. IDLE - For a recurring job, the previous scheduled run is
   * complete and the next scheduled run is pending. This value doesn't apply to one-time jobs.
   * PAUSED - Macie started running the job but additional processing would exceed the monthly
   * sensitive data discovery quota for your account or
   */
  jobStatus?: JobStatus;
  /**
   * The schedule for running the job. Possible values are: ONE_TIME - The job runs only once.
   * SCHEDULED - The job runs on a daily, weekly, or monthly basis.
   */
  jobType?: JobTypeJobSummary;
  lastRunErrorStatus?: LastRunErrorStatus;
  /** The custom name of the job. */
  name?: string;
  userPausedDetails?: UserPausedDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobSummarySchema: Schema<JobSummary> = s.object<JobSummary>(
  {
    bucketCriteria: s.optional(s.lazy(() => s3BucketCriteriaForJobSchema)),
    bucketDefinitions: s.optional(s.array(s.lazy(() => s3BucketDefinitionForJobSchema))),
    createdAt: s.optional(s.dateTime()),
    jobId: s.optional(s.string()),
    jobStatus: s.optional(s.lazy(() => jobStatusSchema)),
    jobType: s.optional(s.lazy(() => jobTypeJobSummarySchema)),
    lastRunErrorStatus: s.optional(s.lazy(() => lastRunErrorStatusSchema)),
    name: s.optional(s.string()),
    userPausedDetails: s.optional(s.lazy(() => userPausedDetailsSchema)),
  },
  { additionalProperties: s.json() },
);
