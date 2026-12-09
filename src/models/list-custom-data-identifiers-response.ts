import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  customDataIdentifierSummarySchema,
  type CustomDataIdentifierSummary,
} from "./custom-data-identifier-summary.js";

export type ListCustomDataIdentifiersResponse = {
  /** An array of objects, one for each custom data identifier. */
  items?: CustomDataIdentifierSummary[];
  /**
   * The string to use in a subsequent request to get the next page of results in a paginated
   * response. This value is null if there are no additional pages.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listCustomDataIdentifiersResponseSchema: Schema<ListCustomDataIdentifiersResponse> =
  s.object<ListCustomDataIdentifiersResponse>(
    {
      items: s.optional(s.array(s.lazy(() => customDataIdentifierSummarySchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
