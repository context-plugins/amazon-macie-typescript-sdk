import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The sort order to apply to the results, based on the value for the field specified by the key
 * property. Valid values are: ASC, sort the results in ascending order; and, DESC, sort the results
 * in descending order.
 */
export const OrderByAmazonMacie2UsageApi = {
  Asc: "ASC",
  Desc: "DESC",
} as const;
export type OrderByAmazonMacie2UsageApi =
  | (typeof OrderByAmazonMacie2UsageApi)[keyof typeof OrderByAmazonMacie2UsageApi]
  | (string & {});

export const orderByAmazonMacie2UsageApiSchema: EnumSchema<OrderByAmazonMacie2UsageApi> =
  s.enumOf<OrderByAmazonMacie2UsageApi>(OrderByAmazonMacie2UsageApi);
