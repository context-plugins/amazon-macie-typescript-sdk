import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the job. Possible values are: CANCELLED - You cancelled the job or, if it's
 * a one-time job, you paused the job and didn't resume it within 30 days. COMPLETE - For a one-time
 * job, Amazon Macie finished processing the data specified for the job. This value doesn't apply to
 * recurring jobs. IDLE - For a recurring job, the previous scheduled run is complete and the next
 * scheduled run is pending. This value doesn't apply to one-time jobs. PAUSED - Macie started
 * running the job but additional processing would exceed the monthly sensitive data discovery quota
 * for your account or
 */
export const JobStatus = {
  Running: "RUNNING",
  Paused: "PAUSED",
  Cancelled: "CANCELLED",
  Complete: "COMPLETE",
  Idle: "IDLE",
  UserPaused: "USER_PAUSED",
} as const;
export type JobStatus = (typeof JobStatus)[keyof typeof JobStatus] | (string & {});

export const jobStatusSchema: EnumSchema<JobStatus> = s.enumOf<JobStatus>(JobStatus);
