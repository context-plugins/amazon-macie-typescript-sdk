import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The schedule for running the job. Possible values are: ONE_TIME - The job runs only once.
 * SCHEDULED - The job runs on a daily, weekly, or monthly basis. The scheduleFrequency property
 * indicates the recurrence pattern for the job.
 */
export const JobType = {
  OneTime: "ONE_TIME",
  Scheduled: "SCHEDULED",
} as const;
export type JobType = (typeof JobType)[keyof typeof JobType] | (string & {});

export const jobTypeSchema: EnumSchema<JobType> = s.enumOf<JobType>(JobType);
