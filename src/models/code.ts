import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the allow list. If the list's criteria specify a regular expression
 * (regex), this value is typically OK. Amazon Macie can compile the expression. If the list's
 * criteria specify an S3 object, possible values are: OK - Macie can retrieve and parse the
 * contents of the object. S3_OBJECT_ACCESS_DENIED - Macie isn't allowed to access the object or the
 * object is encrypted with a customer managed KMS key that Macie isn't allowed to use. Check the
 * bucket policy and other permissions settings for the bucket and the object. If the object is
 * encrypted, also ensure that it's encrypted
 */
export const Code = {
  Ok: "OK",
  S3ObjectNotFound: "S3_OBJECT_NOT_FOUND",
  S3UserAccessDenied: "S3_USER_ACCESS_DENIED",
  S3ObjectAccessDenied: "S3_OBJECT_ACCESS_DENIED",
  S3Throttled: "S3_THROTTLED",
  S3ObjectOversize: "S3_OBJECT_OVERSIZE",
  S3ObjectEmpty: "S3_OBJECT_EMPTY",
  UnknownError: "UNKNOWN_ERROR",
} as const;
export type Code = (typeof Code)[keyof typeof Code] | (string & {});

export const codeSchema: EnumSchema<Code> = s.enumOf<Code>(Code);
