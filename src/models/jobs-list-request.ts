import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { listJobsFilterCriteriaSchema, type ListJobsFilterCriteria } from "./list-jobs-filter-criteria.js";
import { listJobsSortCriteriaSchema, type ListJobsSortCriteria } from "./list-jobs-sort-criteria.js";

export type JobsListRequest = {
  filterCriteria?: ListJobsFilterCriteria;
  /** The maximum number of items to include in each page of the response. */
  maxResults?: number;
  /**
   * The nextToken string that specifies which page of results to return in a paginated response.
   */
  nextToken?: string;
  sortCriteria?: ListJobsSortCriteria;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobsListRequestSchema: Schema<JobsListRequest> = s.object<JobsListRequest>(
  {
    filterCriteria: s.optional(s.lazy(() => listJobsFilterCriteriaSchema)),
    maxResults: s.optional(s.int()),
    nextToken: s.optional(s.string()),
    sortCriteria: s.optional(s.lazy(() => listJobsSortCriteriaSchema)),
  },
  { additionalProperties: s.json() },
);
