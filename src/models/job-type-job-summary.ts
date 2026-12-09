import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The schedule for running the job. Possible values are: ONE_TIME - The job runs only once.
 * SCHEDULED - The job runs on a daily, weekly, or monthly basis.
 */
export const JobTypeJobSummary = {
  OneTime: "ONE_TIME",
  Scheduled: "SCHEDULED",
} as const;
export type JobTypeJobSummary = (typeof JobTypeJobSummary)[keyof typeof JobTypeJobSummary] | (string & {});

export const jobTypeJobSummarySchema: EnumSchema<JobTypeJobSummary> =
  s.enumOf<JobTypeJobSummary>(JobTypeJobSummary);
