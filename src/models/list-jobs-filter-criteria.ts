import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { listJobsFilterTermSchema, type ListJobsFilterTerm } from "./list-jobs-filter-term.js";

export type ListJobsFilterCriteria = {
  /**
   * An array of objects, one for each condition that determines which jobs to exclude from the
   * results.
   */
  excludes?: ListJobsFilterTerm[];
  /**
   * An array of objects, one for each condition that determines which jobs to include in the
   * results.
   */
  includes?: ListJobsFilterTerm[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listJobsFilterCriteriaSchema: Schema<ListJobsFilterCriteria> = s.object<ListJobsFilterCriteria>(
  {
    excludes: s.optional(s.array(s.lazy(() => listJobsFilterTermSchema))),
    includes: s.optional(s.array(s.lazy(() => listJobsFilterTermSchema))),
  },
  { additionalProperties: s.json() },
);
