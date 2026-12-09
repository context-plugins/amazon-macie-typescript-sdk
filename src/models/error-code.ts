import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The error code for the error that caused the request to fail for the account (accountId).
 * Possible values are: ACCOUNT_NOT_FOUND, the account doesn't exist or you're not the Amazon Macie
 * administrator for the account; and, ACCOUNT_PAUSED, Macie isn't enabled for the account in the
 * current Amazon Web Services Region.
 */
export const ErrorCode = {
  AccountPaused: "ACCOUNT_PAUSED",
  AccountNotFound: "ACCOUNT_NOT_FOUND",
} as const;
export type ErrorCode = (typeof ErrorCode)[keyof typeof ErrorCode] | (string & {});

export const errorCodeSchema: EnumSchema<ErrorCode> = s.enumOf<ErrorCode>(ErrorCode);
