import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { allowListSummarySchema, type AllowListSummary } from "./allow-list-summary.js";

export type ListAllowListsResponse = {
  /** An array of objects, one for each allow list. */
  allowLists?: AllowListSummary[];
  /**
   * The string to use in a subsequent request to get the next page of results in a paginated
   * response. This value is null if there are no additional pages.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAllowListsResponseSchema: Schema<ListAllowListsResponse> = s.object<ListAllowListsResponse>(
  {
    allowLists: s.optional(s.array(s.lazy(() => allowListSummarySchema))),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
