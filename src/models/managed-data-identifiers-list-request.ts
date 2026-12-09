import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ManagedDataIdentifiersListRequest = {
  /**
   * The nextToken string that specifies which page of results to return in a paginated response.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const managedDataIdentifiersListRequestSchema: Schema<ManagedDataIdentifiersListRequest> =
  s.object<ManagedDataIdentifiersListRequest>(
    {
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
