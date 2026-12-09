import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The inclusive time period that the usage data applies to. Possible values are: MONTH_TO_DATE, for
 * the current calendar month to date; and, PAST_30_DAYS, for the preceding 30 days.
 */
export const TimeRange = {
  MonthToDate: "MONTH_TO_DATE",
  Past30Days: "PAST_30_DAYS",
} as const;
export type TimeRange = (typeof TimeRange)[keyof typeof TimeRange] | (string & {});

export const timeRangeSchema: EnumSchema<TimeRange> = s.enumOf<TimeRange>(TimeRange);
