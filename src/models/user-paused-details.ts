import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UserPausedDetails = {
  /**
   * The date and time, in UTC and extended ISO 8601 format, when the job or job run will expire and
   * be cancelled if you don't resume it first.
   */
  jobExpiresAt?: Date;
  /**
   * The Amazon Resource Name (ARN) of the Health event that Amazon Macie sent to notify you of the
   * job or job run's pending expiration and cancellation. This value is null if a job has been
   * paused for less than 23 days.
   */
  jobImminentExpirationHealthEventArn?: string;
  /** The date and time, in UTC and extended ISO 8601 format, when you paused the job. */
  jobPausedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const userPausedDetailsSchema: Schema<UserPausedDetails> = s.object<UserPausedDetails>(
  {
    jobExpiresAt: s.optional(s.dateTime()),
    jobImminentExpirationHealthEventArn: s.optional(s.string()),
    jobPausedAt: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
