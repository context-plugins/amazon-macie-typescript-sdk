import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { jobScheduleFrequencySchema, type JobScheduleFrequency } from "./job-schedule-frequency.js";
import { jobTypeJobsRequestSchema, type JobTypeJobsRequest } from "./job-type-jobs-request.js";
import {
  managedDataIdentifierSelectorJobsRequestSchema,
  type ManagedDataIdentifierSelectorJobsRequest,
} from "./managed-data-identifier-selector-jobs-request.js";
import { s3JobDefinitionSchema, type S3JobDefinition } from "./s3-job-definition.js";

export type JobsRequest = {
  /**
   * An array of unique identifiers, one for each allow list for the job to use when it analyzes
   * data.
   */
  allowListIds?: string[];
  /** A unique, case-sensitive token that you provide to ensure the idempotency of the request. */
  clientToken: string;
  /**
   * An array of unique identifiers, one for each custom data identifier for the job to use when it
   * analyzes data. To use only managed data identifiers, don't specify a value for this property
   * and specify a value other than NONE for the managedDataIdentifierSelector property.
   */
  customDataIdentifierIds?: string[];
  /** A custom description of the job. The description can contain as many as 200 characters. */
  description?: string;
  /**
   * For a recurring job, specifies whether to analyze all existing, eligible objects immediately
   * after the job is created (true). To analyze only those objects that are created or changed
   * after you create the job and before the job's first scheduled run, set this value to false. If
   * you configure the job to run only once, don't specify a value for this property.
   */
  initialRun?: boolean;
  /**
   * The schedule for running the job. Valid values are: ONE_TIME - Run the job only once. If you
   * specify this value, don't specify a value for the scheduleFrequency property. SCHEDULED - Run
   * the job on a daily, weekly, or monthly basis. If you specify this value, use the
   * scheduleFrequency property to specify the recurrence pattern for the job.
   */
  jobType: JobTypeJobsRequest;
  /**
   * An array of unique identifiers, one for each managed data identifier for the job to include
   * (use) or exclude (not use) when it analyzes data. Inclusion or exclusion depends on the managed
   * data identifier selection type that you specify for the job (managedDataIdentifierSelector). To
   * retrieve a list of valid values for this property, use the ListManagedDataIdentifiers
   * operation.
   */
  managedDataIdentifierIds?: string[];
  /**
   * The selection type to apply when determining which managed data identifiers the job uses to
   * analyze data. Valid values are: ALL - Use all managed data identifiers. If you specify this
   * value, don't specify any values for the managedDataIdentifierIds property. EXCLUDE - Use all
   * managed data identifiers except the ones specified by the managedDataIdentifierIds property.
   * INCLUDE - Use only the managed data identifiers specified by the managedDataIdentifierIds
   * property. NONE - Don't use any managed data identifiers. If you specify this value, specify at
   * least one value for the customDataIdentifierI
   */
  managedDataIdentifierSelector?: ManagedDataIdentifierSelectorJobsRequest;
  /** A custom name for the job. The name can contain as many as 500 characters. */
  name: string;
  s3JobDefinition: S3JobDefinition;
  /**
   * The sampling depth, as a percentage, for the job to apply when processing objects. This value
   * determines the percentage of eligible objects that the job analyzes. If this value is less than
   * 100, Amazon Macie selects the objects to analyze at random, up to the specified percentage, and
   * analyzes all the data in those objects.
   */
  samplingPercentage?: number;
  scheduleFrequency?: JobScheduleFrequency;
  /**
   * A map of key-value pairs that specifies the tags to associate with the job. A job can have a
   * maximum of 50 tags. Each tag consists of a tag key and an associated tag value. The maximum
   * length of a tag key is 128 characters. The maximum length of a tag value is 256 characters.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobsRequestSchema: Schema<JobsRequest> = s.object<JobsRequest>(
  {
    allowListIds: s.optional(s.array(s.string())),
    clientToken: s.string(),
    customDataIdentifierIds: s.optional(s.array(s.string())),
    description: s.optional(s.string()),
    initialRun: s.optional(s.boolean()),
    jobType: jobTypeJobsRequestSchema,
    managedDataIdentifierIds: s.optional(s.array(s.string())),
    managedDataIdentifierSelector: s.optional(s.lazy(() => managedDataIdentifierSelectorJobsRequestSchema)),
    name: s.string(),
    s3JobDefinition: s3JobDefinitionSchema,
    samplingPercentage: s.optional(s.int()),
    scheduleFrequency: s.optional(s.lazy(() => jobScheduleFrequencySchema)),
    tags: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
