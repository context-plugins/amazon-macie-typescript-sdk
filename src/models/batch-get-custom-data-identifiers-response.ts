import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  batchGetCustomDataIdentifierSummarySchema,
  type BatchGetCustomDataIdentifierSummary,
} from "./batch-get-custom-data-identifier-summary.js";

export type BatchGetCustomDataIdentifiersResponse = {
  /**
   * An array of objects, one for each custom data identifier that matches the criteria specified in
   * the request.
   */
  customDataIdentifiers?: BatchGetCustomDataIdentifierSummary[];
  /**
   * An array of custom data identifier IDs, one for each custom data identifier that was specified
   * in the request but doesn't correlate to an existing custom data identifier.
   */
  notFoundIdentifierIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetCustomDataIdentifiersResponseSchema: Schema<BatchGetCustomDataIdentifiersResponse> =
  s.object<BatchGetCustomDataIdentifiersResponse>(
    {
      customDataIdentifiers: s.optional(s.array(s.lazy(() => batchGetCustomDataIdentifierSummarySchema))),
      notFoundIdentifierIds: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
