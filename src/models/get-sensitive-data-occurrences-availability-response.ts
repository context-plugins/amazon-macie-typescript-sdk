import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  codeAmazonMacie2FindingsApiSchema,
  type CodeAmazonMacie2FindingsApi,
} from "./code-amazon-macie2-findings-api.js";
import { reasonSchema, type Reason } from "./reason.js";

export type GetSensitiveDataOccurrencesAvailabilityResponse = {
  /**
   * Specifies whether occurrences of sensitive data can be retrieved for the finding. Possible
   * values are: AVAILABLE, the sensitive data can be retrieved; and, UNAVAILABLE, the sensitive
   * data can't be retrieved. If this value is UNAVAILABLE, the reasons array indicates why the data
   * can't be retrieved.
   */
  code?: CodeAmazonMacie2FindingsApi;
  /**
   * Specifies why occurrences of sensitive data can't be retrieved for the finding. Possible values
   * are: ACCOUNT_NOT_IN_ORGANIZATION - The affected account isn't currently part of your
   * organization. Or the account is part of your organization but Macie isn't currently enabled for
   * the account. You're not allowed to access the affected S3 object by using Macie.
   * INVALID_CLASSIFICATION_RESULT - There isn't a corresponding sensitive data discovery result for
   * the finding. Or the corresponding sensitive data discovery result isn't available in the
   * current Amazon Web Services Region, is malformed or corru
   */
  reasons?: Reason[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getSensitiveDataOccurrencesAvailabilityResponseSchema: Schema<GetSensitiveDataOccurrencesAvailabilityResponse> =
  s.object<GetSensitiveDataOccurrencesAvailabilityResponse>(
    {
      code: s.optional(s.lazy(() => codeAmazonMacie2FindingsApiSchema)),
      reasons: s.optional(s.array(s.lazy(() => reasonSchema))),
    },
    { additionalProperties: s.json() },
  );
