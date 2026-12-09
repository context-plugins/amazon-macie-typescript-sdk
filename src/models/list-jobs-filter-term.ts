import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  comparatorListJobsFilterTermSchema,
  type ComparatorListJobsFilterTerm,
} from "./comparator-list-jobs-filter-term.js";
import { keyListJobsFilterTermSchema, type KeyListJobsFilterTerm } from "./key-list-jobs-filter-term.js";

export type ListJobsFilterTerm = {
  /** The operator to use to filter the results. */
  comparator?: ComparatorListJobsFilterTerm;
  /** The property to use to filter the results. */
  key?: KeyListJobsFilterTerm;
  /** An array that lists one or more values to use to filter the results. */
  values?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listJobsFilterTermSchema: Schema<ListJobsFilterTerm> = s.object<ListJobsFilterTerm>(
  {
    comparator: s.optional(s.lazy(() => comparatorListJobsFilterTermSchema)),
    key: s.optional(s.lazy(() => keyListJobsFilterTermSchema)),
    values: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
