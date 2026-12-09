import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { jobSummarySchema, type JobSummary } from "./job-summary.js";

export type ListClassificationJobsResponse = {
  /**
   * An array of objects, one for each job that matches the filter criteria specified in the
   * request.
   */
  items?: JobSummary[];
  /**
   * The string to use in a subsequent request to get the next page of results in a paginated
   * response. This value is null if there are no additional pages.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listClassificationJobsResponseSchema: Schema<ListClassificationJobsResponse> =
  s.object<ListClassificationJobsResponse>(
    {
      items: s.optional(s.array(s.lazy(() => jobSummarySchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
