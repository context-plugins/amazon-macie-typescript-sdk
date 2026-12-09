import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeNameSchema, type AttributeName } from "./attribute-name.js";
import {
  orderBySearchResourcesSortCriteriaSchema,
  type OrderBySearchResourcesSortCriteria,
} from "./order-by-search-resources-sort-criteria.js";

export type SearchResourcesSortCriteria = {
  /** The property to sort the results by. */
  attributeName?: AttributeName;
  /**
   * The sort order to apply to the results, based on the value for the property specified by the
   * attributeName property. Valid values are: ASC, sort the results in ascending order; and, DESC,
   * sort the results in descending order.
   */
  orderBy?: OrderBySearchResourcesSortCriteria;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchResourcesSortCriteriaSchema: Schema<SearchResourcesSortCriteria> =
  s.object<SearchResourcesSortCriteria>(
    {
      attributeName: s.optional(s.lazy(() => attributeNameSchema)),
      orderBy: s.optional(s.lazy(() => orderBySearchResourcesSortCriteriaSchema)),
    },
    { additionalProperties: s.json() },
  );
