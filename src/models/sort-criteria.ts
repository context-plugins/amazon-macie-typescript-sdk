import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  orderBySearchResourcesSortCriteriaSchema,
  type OrderBySearchResourcesSortCriteria,
} from "./order-by-search-resources-sort-criteria.js";

export type SortCriteria = {
  /**
   * The name of the property to sort the results by. Valid values are: count, createdAt,
   * policyDetails.action.apiCallDetails.firstSeen, policyDetails.action.apiCallDetails.lastSeen,
   * resourcesAffected, severity.score, type, and updatedAt.
   */
  attributeName?: string;
  /**
   * The sort order to apply to the results, based on the value for the property specified by the
   * attributeName property. Valid values are: ASC, sort the results in ascending order; and, DESC,
   * sort the results in descending order.
   */
  orderBy?: OrderBySearchResourcesSortCriteria;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sortCriteriaSchema: Schema<SortCriteria> = s.object<SortCriteria>(
  {
    attributeName: s.optional(s.string()),
    orderBy: s.optional(s.lazy(() => orderBySearchResourcesSortCriteriaSchema)),
  },
  { additionalProperties: s.json() },
);
