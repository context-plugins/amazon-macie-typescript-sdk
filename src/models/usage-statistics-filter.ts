import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  comparatorAmazonMacie2UsageApiSchema,
  type ComparatorAmazonMacie2UsageApi,
} from "./comparator-amazon-macie2-usage-api.js";
import {
  keyAmazonMacie2UsageApiSchema,
  type KeyAmazonMacie2UsageApi,
} from "./key-amazon-macie2-usage-api.js";

export type UsageStatisticsFilter = {
  /**
   * The operator to use in the condition. If the value for the key property is accountId, this
   * value must be CONTAINS. If the value for the key property is any other supported field, this
   * value can be EQ, GT, GTE, LT, LTE, or NE.
   */
  comparator?: ComparatorAmazonMacie2UsageApi;
  /** The field to use in the condition. */
  key?: KeyAmazonMacie2UsageApi;
  /**
   * An array that lists values to use in the condition, based on the value for the field specified
   * by the key property. If the value for the key property is accountId, this array can specify
   * multiple values. Otherwise, this array can specify only one value. Valid values for each
   * supported field are: accountId - The unique identifier for an Amazon Web Services account.
   * freeTrialStartDate - The date and time, in UTC and extended ISO 8601 format, when the Amazon
   * Macie free trial started for an account. serviceLimit - A Boolean (true or false) value that
   * indicates whether an account has reached its mo
   */
  values?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const usageStatisticsFilterSchema: Schema<UsageStatisticsFilter> = s.object<UsageStatisticsFilter>(
  {
    comparator: s.optional(s.lazy(() => comparatorAmazonMacie2UsageApiSchema)),
    key: s.optional(s.lazy(() => keyAmazonMacie2UsageApiSchema)),
    values: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
