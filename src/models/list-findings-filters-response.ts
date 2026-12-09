import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { findingsFilterListItemSchema, type FindingsFilterListItem } from "./findings-filter-list-item.js";

export type ListFindingsFiltersResponse = {
  /** An array of objects, one for each filter that's associated with the account. */
  findingsFilterListItems?: FindingsFilterListItem[];
  /**
   * The string to use in a subsequent request to get the next page of results in a paginated
   * response. This value is null if there are no additional pages.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listFindingsFiltersResponseSchema: Schema<ListFindingsFiltersResponse> =
  s.object<ListFindingsFiltersResponse>(
    {
      findingsFilterListItems: s.optional(s.array(s.lazy(() => findingsFilterListItemSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
