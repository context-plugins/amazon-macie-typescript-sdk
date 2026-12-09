import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListFindingsResponse = {
  /**
   * An array of strings, where each string is the unique identifier for a finding that matches the
   * filter criteria specified in the request.
   */
  findingIds?: string[];
  /**
   * The string to use in a subsequent request to get the next page of results in a paginated
   * response. This value is null if there are no additional pages.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listFindingsResponseSchema: Schema<ListFindingsResponse> = s.object<ListFindingsResponse>(
  {
    findingIds: s.optional(s.array(s.string())),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
