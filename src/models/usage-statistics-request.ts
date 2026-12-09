import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  timeRangeUsageStatisticsRequestSchema,
  type TimeRangeUsageStatisticsRequest,
} from "./time-range-usage-statistics-request.js";
import { usageStatisticsFilterSchema, type UsageStatisticsFilter } from "./usage-statistics-filter.js";
import { usageStatisticsSortBySchema, type UsageStatisticsSortBy } from "./usage-statistics-sort-by.js";

export type UsageStatisticsRequest = {
  /**
   * An array of objects, one for each condition to use to filter the query results. If you specify
   * more than one condition, Amazon Macie uses an AND operator to join the conditions.
   */
  filterBy?: UsageStatisticsFilter[];
  /** The maximum number of items to include in each page of the response. */
  maxResults?: number;
  /**
   * The nextToken string that specifies which page of results to return in a paginated response.
   */
  nextToken?: string;
  sortBy?: UsageStatisticsSortBy;
  /**
   * The inclusive time period to query usage data for. Valid values are: MONTH_TO_DATE, for the
   * current calendar month to date; and, PAST_30_DAYS, for the preceding 30 days. If you don't
   * specify a value, Amazon Macie provides usage data for the preceding 30 days.
   */
  timeRange?: TimeRangeUsageStatisticsRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const usageStatisticsRequestSchema: Schema<UsageStatisticsRequest> = s.object<UsageStatisticsRequest>(
  {
    filterBy: s.optional(s.array(s.lazy(() => usageStatisticsFilterSchema))),
    maxResults: s.optional(s.int()),
    nextToken: s.optional(s.string()),
    sortBy: s.optional(s.lazy(() => usageStatisticsSortBySchema)),
    timeRange: s.optional(s.lazy(() => timeRangeUsageStatisticsRequestSchema)),
  },
  { additionalProperties: s.json() },
);
