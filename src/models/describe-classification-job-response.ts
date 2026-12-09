import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { jobScheduleFrequencySchema, type JobScheduleFrequency } from "./job-schedule-frequency.js";
import { jobStatusSchema, type JobStatus } from "./job-status.js";
import { jobTypeSchema, type JobType } from "./job-type.js";
import { lastRunErrorStatusSchema, type LastRunErrorStatus } from "./last-run-error-status.js";
import {
  managedDataIdentifierSelectorSchema,
  type ManagedDataIdentifierSelector,
} from "./managed-data-identifier-selector.js";
import { s3JobDefinitionSchema, type S3JobDefinition } from "./s3-job-definition.js";
import { statisticsSchema, type Statistics } from "./statistics.js";
import { userPausedDetailsSchema, type UserPausedDetails } from "./user-paused-details.js";

export type DescribeClassificationJobResponse = {
  /**
   * An array of unique identifiers, one for each allow list that the job is configured to use when
   * it analyzes data.
   */
  allowListIds?: string[];
  /** The token that was provided to ensure the idempotency of the request to create the job. */
  clientToken?: string;
  /** The date and time, in UTC and extended ISO 8601 format, when the job was created. */
  createdAt?: Date;
  /**
   * An array of unique identifiers, one for each custom data identifier that the job is configured
   * to use when it analyzes data. This value is null if the job is configured to use only managed
   * data identifiers to analyze data.
   */
  customDataIdentifierIds?: string[];
  /** The custom description of the job. */
  description?: string;
  /**
   * For a recurring job, specifies whether you configured the job to analyze all existing, eligible
   * objects immediately after the job was created (true). If you configured the job to analyze only
   * those objects that were created or changed after the job was created and before the job's first
   * scheduled run, this value is false. This value is also false for a one-time job.
   */
  initialRun?: boolean;
  /** The Amazon Resource Name (ARN) of the job. */
  jobArn?: string;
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
   * SCHEDULED - The job runs on a daily, weekly, or monthly basis. The scheduleFrequency property
   * indicates the recurrence pattern for the job.
   */
  jobType?: JobType;
  lastRunErrorStatus?: LastRunErrorStatus;
  /**
   * The date and time, in UTC and extended ISO 8601 format, when the job started. If the job is a
   * recurring job, this value indicates when the most recent run started or, if the job hasn't run
   * yet, when the job was created.
   */
  lastRunTime?: Date;
  /**
   * An array of unique identifiers, one for each managed data identifier that the job is explicitly
   * configured to include (use) or exclude (not use) when it analyzes data. Inclusion or exclusion
   * depends on the managed data identifier selection type specified for the job
   * (managedDataIdentifierSelector).This value is null if the job's managed data identifier
   * selection type is ALL, NONE, or RECOMMENDED.
   */
  managedDataIdentifierIds?: string[];
  /**
   * The selection type that determines which managed data identifiers the job uses when it analyzes
   * data. Possible values are: ALL - Use all managed data identifiers. EXCLUDE - Use all managed
   * data identifiers except the ones specified by the managedDataIdentifierIds property. INCLUDE -
   * Use only the managed data identifiers specified by the managedDataIdentifierIds property. NONE
   * - Don't use any managed data identifiers. Use only custom data identifiers
   * (customDataIdentifierIds). RECOMMENDED (default) - Use the recommended set of managed data
   * identifiers. If this value is null, the job uses the re
   */
  managedDataIdentifierSelector?: ManagedDataIdentifierSelector;
  /** The custom name of the job. */
  name?: string;
  s3JobDefinition?: S3JobDefinition;
  /**
   * The sampling depth, as a percentage, that determines the percentage of eligible objects that
   * the job analyzes.
   */
  samplingPercentage?: number;
  scheduleFrequency?: JobScheduleFrequency;
  statistics?: Statistics;
  /**
   * A map of key-value pairs that specifies which tags (keys and values) are associated with the
   * job.
   */
  tags?: Record<string, string>;
  userPausedDetails?: UserPausedDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeClassificationJobResponseSchema: Schema<DescribeClassificationJobResponse> =
  s.object<DescribeClassificationJobResponse>(
    {
      allowListIds: s.optional(s.array(s.string())),
      clientToken: s.optional(s.string()),
      createdAt: s.optional(s.dateTime()),
      customDataIdentifierIds: s.optional(s.array(s.string())),
      description: s.optional(s.string()),
      initialRun: s.optional(s.boolean()),
      jobArn: s.optional(s.string()),
      jobId: s.optional(s.string()),
      jobStatus: s.optional(s.lazy(() => jobStatusSchema)),
      jobType: s.optional(s.lazy(() => jobTypeSchema)),
      lastRunErrorStatus: s.optional(s.lazy(() => lastRunErrorStatusSchema)),
      lastRunTime: s.optional(s.dateTime()),
      managedDataIdentifierIds: s.optional(s.array(s.string())),
      managedDataIdentifierSelector: s.optional(s.lazy(() => managedDataIdentifierSelectorSchema)),
      name: s.optional(s.string()),
      s3JobDefinition: s.optional(s.lazy(() => s3JobDefinitionSchema)),
      samplingPercentage: s.optional(s.int()),
      scheduleFrequency: s.optional(s.lazy(() => jobScheduleFrequencySchema)),
      statistics: s.optional(s.lazy(() => statisticsSchema)),
      tags: s.optional(s.record(s.string(), s.string())),
      userPausedDetails: s.optional(s.lazy(() => userPausedDetailsSchema)),
    },
    { additionalProperties: s.json() },
  );
