import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MonthlySchedule = {
  /**
   * The numeric day of the month when Amazon Macie runs the job. This value can be an integer from
   * 1 through 31. If this value exceeds the number of days in a certain month, Macie doesn't run
   * the job that month. Macie runs the job only during months that have the specified day. For
   * example, if this value is 31 and a month has only 30 days, Macie doesn't run the job that
   * month. To run the job every month, specify a value that's less than 29.
   */
  dayOfMonth?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const monthlyScheduleSchema: Schema<MonthlySchedule> = s.object<MonthlySchedule>(
  {
    dayOfMonth: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
