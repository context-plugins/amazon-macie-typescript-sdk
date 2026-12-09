import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CustomDataIdentifiersListRequest = {
  /** The maximum number of items to include in each page of the response. */
  maxResults?: number;
  /**
   * The nextToken string that specifies which page of results to return in a paginated response.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customDataIdentifiersListRequestSchema: Schema<CustomDataIdentifiersListRequest> =
  s.object<CustomDataIdentifiersListRequest>(
    {
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
