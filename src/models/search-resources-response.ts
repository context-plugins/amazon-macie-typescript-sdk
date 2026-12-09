import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { matchingResourceSchema, type MatchingResource } from "./matching-resource.js";

export type SearchResourcesResponse = {
  /**
   * An array of objects, one for each resource that matches the filter criteria specified in the
   * request.
   */
  matchingResources?: MatchingResource[];
  /**
   * The string to use in a subsequent request to get the next page of results in a paginated
   * response. This value is null if there are no additional pages.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchResourcesResponseSchema: Schema<SearchResourcesResponse> =
  s.object<SearchResourcesResponse>(
    {
      matchingResources: s.optional(s.array(s.lazy(() => matchingResourceSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
