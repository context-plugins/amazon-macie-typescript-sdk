import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sortCriteriaSchema, type SortCriteria } from "./sort-criteria.js";

export type FindingsDescribeRequest = {
  /**
   * An array of strings that lists the unique identifiers for the findings to retrieve. You can
   * specify as many as 50 unique identifiers in this array.
   */
  findingIds: string[];
  sortCriteria?: SortCriteria;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const findingsDescribeRequestSchema: Schema<FindingsDescribeRequest> =
  s.object<FindingsDescribeRequest>(
    {
      findingIds: s.array(s.string()),
      sortCriteria: s.optional(s.lazy(() => sortCriteriaSchema)),
    },
    { additionalProperties: s.json() },
  );
