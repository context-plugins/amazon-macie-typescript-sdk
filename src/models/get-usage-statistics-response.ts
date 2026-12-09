import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { timeRangeSchema, type TimeRange } from "./time-range.js";
import { usageRecordSchema, type UsageRecord } from "./usage-record.js";

export type GetUsageStatisticsResponse = {
  /**
   * The string to use in a subsequent request to get the next page of results in a paginated
   * response. This value is null if there are no additional pages.
   */
  nextToken?: string;
  /**
   * An array of objects that contains the results of the query. Each object contains the data for
   * an account that matches the filter criteria specified in the request.
   */
  records?: UsageRecord[];
  /**
   * The inclusive time period that the usage data applies to. Possible values are: MONTH_TO_DATE,
   * for the current calendar month to date; and, PAST_30_DAYS, for the preceding 30 days.
   */
  timeRange?: TimeRange;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getUsageStatisticsResponseSchema: Schema<GetUsageStatisticsResponse> =
  s.object<GetUsageStatisticsResponse>(
    {
      nextToken: s.optional(s.string()),
      records: s.optional(s.array(s.lazy(() => usageRecordSchema))),
      timeRange: s.optional(s.lazy(() => timeRangeSchema)),
    },
    { additionalProperties: s.json() },
  );
