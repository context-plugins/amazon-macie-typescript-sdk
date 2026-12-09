import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  keyUsageStatisticsSortBySchema,
  type KeyUsageStatisticsSortBy,
} from "./key-usage-statistics-sort-by.js";
import {
  orderByAmazonMacie2UsageApiSchema,
  type OrderByAmazonMacie2UsageApi,
} from "./order-by-amazon-macie2-usage-api.js";

export type UsageStatisticsSortBy = {
  /** The field to sort the results by. */
  key?: KeyUsageStatisticsSortBy;
  /**
   * The sort order to apply to the results, based on the value for the field specified by the key
   * property. Valid values are: ASC, sort the results in ascending order; and, DESC, sort the
   * results in descending order.
   */
  orderBy?: OrderByAmazonMacie2UsageApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const usageStatisticsSortBySchema: Schema<UsageStatisticsSortBy> = s.object<UsageStatisticsSortBy>(
  {
    key: s.optional(s.lazy(() => keyUsageStatisticsSortBySchema)),
    orderBy: s.optional(s.lazy(() => orderByAmazonMacie2UsageApiSchema)),
  },
  { additionalProperties: s.json() },
);
