import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAmazonMacie2FindingsApiSchema,
  type StatusAmazonMacie2FindingsApi,
} from "./status-amazon-macie2-findings-api.js";

export type GetSensitiveDataOccurrencesResponse = {
  /**
   * If an error occurred when Amazon Macie attempted to retrieve occurrences of sensitive data
   * reported by the finding, a description of the error that occurred. This value is null if the
   * status (status) of the request is PROCESSING or SUCCESS.
   */
  error?: string;
  /**
   * A map that specifies 1-100 types of sensitive data reported by the finding and, for each type,
   * 1-10 occurrences of sensitive data.
   */
  sensitiveDataOccurrences?: Record<string, unknown>;
  /**
   * The status of the request to retrieve occurrences of sensitive data reported by the finding.
   * Possible values are: ERROR - An error occurred when Amazon Macie attempted to locate, retrieve,
   * or encrypt the sensitive data. The error value indicates the nature of the error that occurred.
   * PROCESSING - Macie is processing the request. SUCCESS - Macie successfully located, retrieved,
   * and encrypted the sensitive data.
   */
  status?: StatusAmazonMacie2FindingsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getSensitiveDataOccurrencesResponseSchema: Schema<GetSensitiveDataOccurrencesResponse> =
  s.object<GetSensitiveDataOccurrencesResponse>(
    {
      error: s.optional(s.string()),
      sensitiveDataOccurrences: s.optional(s.record(s.string(), s.unknown())),
      status: s.optional(s.lazy(() => statusAmazonMacie2FindingsApiSchema)),
    },
    { additionalProperties: s.json() },
  );
