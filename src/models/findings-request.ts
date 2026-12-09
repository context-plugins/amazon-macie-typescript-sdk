import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { findingCriteriaSchema, type FindingCriteria } from "./finding-criteria.js";
import { sortCriteriaSchema, type SortCriteria } from "./sort-criteria.js";

export type FindingsRequest = {
  findingCriteria?: FindingCriteria;
  /** The maximum number of items to include in each page of the response. */
  maxResults?: number;
  /**
   * The nextToken string that specifies which page of results to return in a paginated response.
   */
  nextToken?: string;
  sortCriteria?: SortCriteria;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const findingsRequestSchema: Schema<FindingsRequest> = s.object<FindingsRequest>(
  {
    findingCriteria: s.optional(s.lazy(() => findingCriteriaSchema)),
    maxResults: s.optional(s.int()),
    nextToken: s.optional(s.string()),
    sortCriteria: s.optional(s.lazy(() => sortCriteriaSchema)),
  },
  { additionalProperties: s.json() },
);
