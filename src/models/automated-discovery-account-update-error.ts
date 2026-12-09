import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorCodeSchema, type ErrorCode } from "./error-code.js";

export type AutomatedDiscoveryAccountUpdateError = {
  /** The Amazon Web Services account ID for the account that the request applied to. */
  accountId?: string;
  /**
   * The error code for the error that caused the request to fail for the account (accountId).
   * Possible values are: ACCOUNT_NOT_FOUND, the account doesn't exist or you're not the Amazon
   * Macie administrator for the account; and, ACCOUNT_PAUSED, Macie isn't enabled for the account
   * in the current Amazon Web Services Region.
   */
  errorCode?: ErrorCode;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedDiscoveryAccountUpdateErrorSchema: Schema<AutomatedDiscoveryAccountUpdateError> =
  s.object<AutomatedDiscoveryAccountUpdateError>(
    {
      accountId: s.optional(s.string()),
      errorCode: s.optional(s.lazy(() => errorCodeSchema)),
    },
    { additionalProperties: s.json() },
  );
