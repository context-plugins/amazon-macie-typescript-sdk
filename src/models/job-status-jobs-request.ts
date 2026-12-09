import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The new status for the job. Valid values are: CANCELLED - Stops the job permanently and cancels
 * it. This value is valid only if the job's current status is IDLE, PAUSED, RUNNING, or
 * USER_PAUSED. If you specify this value and the job's current status is RUNNING, Amazon Macie
 * immediately begins to stop all processing tasks for the job. You can't resume or restart a job
 * after you cancel it. RUNNING - Resumes the job. This value is valid only if the job's current
 * status is USER_PAUSED. If you paused the job while it was actively running and you specify this
 * value less than 30 days after you paused
 */
export const JobStatusJobsRequest = {
  Running: "RUNNING",
  Paused: "PAUSED",
  Cancelled: "CANCELLED",
  Complete: "COMPLETE",
  Idle: "IDLE",
  UserPaused: "USER_PAUSED",
} as const;
export type JobStatusJobsRequest =
  | (typeof JobStatusJobsRequest)[keyof typeof JobStatusJobsRequest]
  | (string & {});

export const jobStatusJobsRequestSchema: EnumSchema<JobStatusJobsRequest> =
  s.enumOf<JobStatusJobsRequest>(JobStatusJobsRequest);
