import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  classificationScopeSummarySchema,
  type ClassificationScopeSummary,
} from "./classification-scope-summary.js";

export type ListClassificationScopesResponse = {
  /**
   * An array that specifies the unique identifier and name of the classification scope for the
   * account.
   */
  classificationScopes?: ClassificationScopeSummary[];
  /**
   * The string to use in a subsequent request to get the next page of results in a paginated
   * response. This value is null if there are no additional pages.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listClassificationScopesResponseSchema: Schema<ListClassificationScopesResponse> =
  s.object<ListClassificationScopesResponse>(
    {
      classificationScopes: s.optional(s.array(s.lazy(() => classificationScopeSummarySchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
