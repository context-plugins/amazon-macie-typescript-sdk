import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The operator to use in the condition. Valid values are EQ (equals) and NE (not equals). */
export const ComparatorAmazonMacie2JobsApi = {
  Eq: "EQ",
  Gt: "GT",
  Gte: "GTE",
  Lt: "LT",
  Lte: "LTE",
  Ne: "NE",
  Contains: "CONTAINS",
  StartsWith: "STARTS_WITH",
} as const;
export type ComparatorAmazonMacie2JobsApi =
  | (typeof ComparatorAmazonMacie2JobsApi)[keyof typeof ComparatorAmazonMacie2JobsApi]
  | (string & {});

export const comparatorAmazonMacie2JobsApiSchema: EnumSchema<ComparatorAmazonMacie2JobsApi> =
  s.enumOf<ComparatorAmazonMacie2JobsApi>(ComparatorAmazonMacie2JobsApi);
