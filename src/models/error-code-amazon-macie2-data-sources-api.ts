import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The code for an error or issue that prevented Amazon Macie from retrieving and processing
 * information about the bucket and the bucket's objects. Possible values are: ACCESS_DENIED - Macie
 * doesn't have permission to retrieve the information. For example, the bucket has a restrictive
 * bucket policy and Amazon S3 denied the request. BUCKET_COUNT_EXCEEDS_QUOTA - Retrieving and
 * processing the information would exceed the quota for the number of buckets that Macie monitors
 * for an account (10,000). If this value is null, Macie was able to retrieve and process the
 * information.
 */
export const ErrorCodeAmazonMacie2DataSourcesApi = {
  AccessDenied: "ACCESS_DENIED",
  BucketCountExceedsQuota: "BUCKET_COUNT_EXCEEDS_QUOTA",
} as const;
export type ErrorCodeAmazonMacie2DataSourcesApi =
  | (typeof ErrorCodeAmazonMacie2DataSourcesApi)[keyof typeof ErrorCodeAmazonMacie2DataSourcesApi]
  | (string & {});

export const errorCodeAmazonMacie2DataSourcesApiSchema: EnumSchema<ErrorCodeAmazonMacie2DataSourcesApi> =
  s.enumOf<ErrorCodeAmazonMacie2DataSourcesApi>(ErrorCodeAmazonMacie2DataSourcesApi);
