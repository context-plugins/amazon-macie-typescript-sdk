import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  searchResourcesBucketCriteriaSchema,
  type SearchResourcesBucketCriteria,
} from "./search-resources-bucket-criteria.js";
import {
  searchResourcesSortCriteriaSchema,
  type SearchResourcesSortCriteria,
} from "./search-resources-sort-criteria.js";

export type DatasourcesSearchResourcesRequest = {
  bucketCriteria?: SearchResourcesBucketCriteria;
  /**
   * The maximum number of items to include in each page of the response. The default value is 50.
   */
  maxResults?: number;
  /**
   * The nextToken string that specifies which page of results to return in a paginated response.
   */
  nextToken?: string;
  sortCriteria?: SearchResourcesSortCriteria;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const datasourcesSearchResourcesRequestSchema: Schema<DatasourcesSearchResourcesRequest> =
  s.object<DatasourcesSearchResourcesRequest>(
    {
      bucketCriteria: s.optional(s.lazy(() => searchResourcesBucketCriteriaSchema)),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      sortCriteria: s.optional(s.lazy(() => searchResourcesSortCriteriaSchema)),
    },
    { additionalProperties: s.json() },
  );
