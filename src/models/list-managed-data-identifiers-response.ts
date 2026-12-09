import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  managedDataIdentifierSummarySchema,
  type ManagedDataIdentifierSummary,
} from "./managed-data-identifier-summary.js";

export type ListManagedDataIdentifiersResponse = {
  /** An array of objects, one for each managed data identifier. */
  items?: ManagedDataIdentifierSummary[];
  /**
   * The string to use in a subsequent request to get the next page of results in a paginated
   * response. This value is null if there are no additional pages.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listManagedDataIdentifiersResponseSchema: Schema<ListManagedDataIdentifiersResponse> =
  s.object<ListManagedDataIdentifiersResponse>(
    {
      items: s.optional(s.array(s.lazy(() => managedDataIdentifierSummarySchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
