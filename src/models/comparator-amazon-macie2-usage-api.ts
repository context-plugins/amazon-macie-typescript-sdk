import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The operator to use in the condition. If the value for the key property is accountId, this value
 * must be CONTAINS. If the value for the key property is any other supported field, this value can
 * be EQ, GT, GTE, LT, LTE, or NE.
 */
export const ComparatorAmazonMacie2UsageApi = {
  Gt: "GT",
  Gte: "GTE",
  Lt: "LT",
  Lte: "LTE",
  Eq: "EQ",
  Ne: "NE",
  Contains: "CONTAINS",
} as const;
export type ComparatorAmazonMacie2UsageApi =
  | (typeof ComparatorAmazonMacie2UsageApi)[keyof typeof ComparatorAmazonMacie2UsageApi]
  | (string & {});

export const comparatorAmazonMacie2UsageApiSchema: EnumSchema<ComparatorAmazonMacie2UsageApi> =
  s.enumOf<ComparatorAmazonMacie2UsageApi>(ComparatorAmazonMacie2UsageApi);
