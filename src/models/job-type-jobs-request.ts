import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The schedule for running the job. Valid values are: ONE_TIME - Run the job only once. If you
 * specify this value, don't specify a value for the scheduleFrequency property. SCHEDULED - Run the
 * job on a daily, weekly, or monthly basis. If you specify this value, use the scheduleFrequency
 * property to specify the recurrence pattern for the job.
 */
export const JobTypeJobsRequest = {
  OneTime: "ONE_TIME",
  Scheduled: "SCHEDULED",
} as const;
export type JobTypeJobsRequest = (typeof JobTypeJobsRequest)[keyof typeof JobTypeJobsRequest] | (string & {});

export const jobTypeJobsRequestSchema: EnumSchema<JobTypeJobsRequest> =
  s.enumOf<JobTypeJobsRequest>(JobTypeJobsRequest);
