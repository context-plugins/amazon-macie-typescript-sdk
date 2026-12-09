import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UnprocessableEntityExceptionError = {
  /**
   * The type of error that occurred and prevented Amazon Macie from retrieving occurrences of
   * sensitive data reported by the finding. Possible values are: ACCOUNT_NOT_IN_ORGANIZATION - The
   * affected account isn't currently part of your organization. Or the account is part of your
   * organization but Macie isn't currently enabled for the account. You're not allowed to access
   * the affected S3 object by using Macie. INVALID_CLASSIFICATION_RESULT - There isn't a
   * corresponding sensitive data discovery result for the finding. Or the corresponding sensitive
   * data discovery result isn't available in the current
   */
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const unprocessableEntityExceptionErrorSchema: Schema<UnprocessableEntityExceptionError> =
  s.object<UnprocessableEntityExceptionError>(
    {
      message: s.string(),
    },
    { additionalProperties: s.json() },
  );
