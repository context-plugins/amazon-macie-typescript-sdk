import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  attributeNameAmazonMacie2FindingsApiSchema,
  type AttributeNameAmazonMacie2FindingsApi,
} from "./attribute-name-amazon-macie2-findings-api.js";
import {
  orderBySearchResourcesSortCriteriaSchema,
  type OrderBySearchResourcesSortCriteria,
} from "./order-by-search-resources-sort-criteria.js";

export type FindingStatisticsSortCriteria = {
  /**
   * The grouping to sort the results by. Valid values are: count, sort the results by the number of
   * findings in each group of results; and, groupKey, sort the results by the name of each group of
   * results.
   */
  attributeName?: AttributeNameAmazonMacie2FindingsApi;
  /**
   * The sort order to apply to the results, based on the value for the property specified by the
   * attributeName property. Valid values are: ASC, sort the results in ascending order; and, DESC,
   * sort the results in descending order.
   */
  orderBy?: OrderBySearchResourcesSortCriteria;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const findingStatisticsSortCriteriaSchema: Schema<FindingStatisticsSortCriteria> =
  s.object<FindingStatisticsSortCriteria>(
    {
      attributeName: s.optional(s.lazy(() => attributeNameAmazonMacie2FindingsApiSchema)),
      orderBy: s.optional(s.lazy(() => orderBySearchResourcesSortCriteriaSchema)),
    },
    { additionalProperties: s.json() },
  );
