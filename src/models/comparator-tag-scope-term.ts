import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The operator to use in the condition. Valid values are EQ (equals) or NE (not equals). */
export const ComparatorTagScopeTerm = {
  Eq: "EQ",
  Gt: "GT",
  Gte: "GTE",
  Lt: "LT",
  Lte: "LTE",
  Ne: "NE",
  Contains: "CONTAINS",
  StartsWith: "STARTS_WITH",
} as const;
export type ComparatorTagScopeTerm =
  | (typeof ComparatorTagScopeTerm)[keyof typeof ComparatorTagScopeTerm]
  | (string & {});

export const comparatorTagScopeTermSchema: EnumSchema<ComparatorTagScopeTerm> =
  s.enumOf<ComparatorTagScopeTerm>(ComparatorTagScopeTerm);
