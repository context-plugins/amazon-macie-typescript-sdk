import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The sort order to apply to the results, based on the value for the property specified by the
 * attributeName property. Valid values are: ASC, sort the results in ascending order; and, DESC,
 * sort the results in descending order.
 */
export const OrderBySearchResourcesSortCriteria = {
  Asc: "ASC",
  Desc: "DESC",
} as const;
export type OrderBySearchResourcesSortCriteria =
  | (typeof OrderBySearchResourcesSortCriteria)[keyof typeof OrderBySearchResourcesSortCriteria]
  | (string & {});

export const orderBySearchResourcesSortCriteriaSchema: EnumSchema<OrderBySearchResourcesSortCriteria> =
  s.enumOf<OrderBySearchResourcesSortCriteria>(OrderBySearchResourcesSortCriteria);
