import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { timeRangeSchema, type TimeRange } from "./time-range.js";
import { usageTotalSchema, type UsageTotal } from "./usage-total.js";

export type GetUsageTotalsResponse = {
  /**
   * The inclusive time period that the usage data applies to. Possible values are: MONTH_TO_DATE,
   * for the current calendar month to date; and, PAST_30_DAYS, for the preceding 30 days.
   */
  timeRange?: TimeRange;
  /**
   * An array of objects that contains the results of the query. Each object contains the data for a
   * specific usage metric.
   */
  usageTotals?: UsageTotal[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getUsageTotalsResponseSchema: Schema<GetUsageTotalsResponse> = s.object<GetUsageTotalsResponse>(
  {
    timeRange: s.optional(s.lazy(() => timeRangeSchema)),
    usageTotals: s.optional(s.array(s.lazy(() => usageTotalSchema))),
  },
  { additionalProperties: s.json() },
);
