import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The operator to use to filter the results. */
export const ComparatorListJobsFilterTerm = {
  Eq: "EQ",
  Gt: "GT",
  Gte: "GTE",
  Lt: "LT",
  Lte: "LTE",
  Ne: "NE",
  Contains: "CONTAINS",
  StartsWith: "STARTS_WITH",
} as const;
export type ComparatorListJobsFilterTerm =
  | (typeof ComparatorListJobsFilterTerm)[keyof typeof ComparatorListJobsFilterTerm]
  | (string & {});

export const comparatorListJobsFilterTermSchema: EnumSchema<ComparatorListJobsFilterTerm> =
  s.enumOf<ComparatorListJobsFilterTerm>(ComparatorListJobsFilterTerm);
