import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The sort order to apply to the results, based on the value specified by the attributeName
 * property. Valid values are: ASC, sort the results in ascending order; and, DESC, sort the results
 * in descending order.
 */
export const OrderBy = {
  Asc: "ASC",
  Desc: "DESC",
} as const;
export type OrderBy = (typeof OrderBy)[keyof typeof OrderBy] | (string & {});

export const orderBySchema: EnumSchema<OrderBy> = s.enumOf<OrderBy>(OrderBy);
