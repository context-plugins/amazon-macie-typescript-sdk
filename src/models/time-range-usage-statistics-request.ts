import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The inclusive time period to query usage data for. Valid values are: MONTH_TO_DATE, for the
 * current calendar month to date; and, PAST_30_DAYS, for the preceding 30 days. If you don't
 * specify a value, Amazon Macie provides usage data for the preceding 30 days.
 */
export const TimeRangeUsageStatisticsRequest = {
  MonthToDate: "MONTH_TO_DATE",
  Past30Days: "PAST_30_DAYS",
} as const;
export type TimeRangeUsageStatisticsRequest =
  | (typeof TimeRangeUsageStatisticsRequest)[keyof typeof TimeRangeUsageStatisticsRequest]
  | (string & {});

export const timeRangeUsageStatisticsRequestSchema: EnumSchema<TimeRangeUsageStatisticsRequest> =
  s.enumOf<TimeRangeUsageStatisticsRequest>(TimeRangeUsageStatisticsRequest);
