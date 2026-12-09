import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bucketCriteriaAdditionalPropertiesSchema,
  type BucketCriteriaAdditionalProperties,
} from "./bucket-criteria-additional-properties.js";
import { bucketSortCriteriaSchema, type BucketSortCriteria } from "./bucket-sort-criteria.js";

export type DatasourcesS3Request = {
  /** The criteria to use to filter the query results. */
  criteria?: Record<string, BucketCriteriaAdditionalProperties>;
  /**
   * The maximum number of items to include in each page of the response. The default value is 50.
   */
  maxResults?: number;
  /**
   * The nextToken string that specifies which page of results to return in a paginated response.
   */
  nextToken?: string;
  sortCriteria?: BucketSortCriteria;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const datasourcesS3RequestSchema: Schema<DatasourcesS3Request> = s.object<DatasourcesS3Request>(
  {
    criteria: s.optional(
      s.record(
        s.string(),
        s.lazy(() => bucketCriteriaAdditionalPropertiesSchema),
      ),
    ),
    maxResults: s.optional(s.int()),
    nextToken: s.optional(s.string()),
    sortCriteria: s.optional(s.lazy(() => bucketSortCriteriaSchema)),
  },
  { additionalProperties: s.json() },
);
