import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  attributeNameAmazonMacie2JobsApiSchema,
  type AttributeNameAmazonMacie2JobsApi,
} from "./attribute-name-amazon-macie2-jobs-api.js";
import {
  orderBySearchResourcesSortCriteriaSchema,
  type OrderBySearchResourcesSortCriteria,
} from "./order-by-search-resources-sort-criteria.js";

export type ListJobsSortCriteria = {
  /** The property to sort the results by. */
  attributeName?: AttributeNameAmazonMacie2JobsApi;
  /**
   * The sort order to apply to the results, based on the value for the property specified by the
   * attributeName property. Valid values are: ASC, sort the results in ascending order; and, DESC,
   * sort the results in descending order.
   */
  orderBy?: OrderBySearchResourcesSortCriteria;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listJobsSortCriteriaSchema: Schema<ListJobsSortCriteria> = s.object<ListJobsSortCriteria>(
  {
    attributeName: s.optional(s.lazy(() => attributeNameAmazonMacie2JobsApiSchema)),
    orderBy: s.optional(s.lazy(() => orderBySearchResourcesSortCriteriaSchema)),
  },
  { additionalProperties: s.json() },
);
