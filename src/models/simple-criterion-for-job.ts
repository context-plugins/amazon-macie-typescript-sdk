import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  comparatorAmazonMacie2JobsApiSchema,
  type ComparatorAmazonMacie2JobsApi,
} from "./comparator-amazon-macie2-jobs-api.js";
import { keyAmazonMacie2JobsApiSchema, type KeyAmazonMacie2JobsApi } from "./key-amazon-macie2-jobs-api.js";

export type SimpleCriterionForJob = {
  /** The operator to use in the condition. Valid values are EQ (equals) and NE (not equals). */
  comparator?: ComparatorAmazonMacie2JobsApi;
  /** The property to use in the condition. */
  key?: KeyAmazonMacie2JobsApi;
  /**
   * An array that lists one or more values to use in the condition. If you specify multiple values,
   * Amazon Macie uses OR logic to join the values. Valid values for each supported property (key)
   * are: ACCOUNT_ID - A string that represents the unique identifier for the Amazon Web Services
   * account that owns the bucket. S3_BUCKET_EFFECTIVE_PERMISSION - A string that represents an
   * enumerated value that Macie defines for the BucketPublicAccess.effectivePermission property of
   * a bucket. S3_BUCKET_NAME - A string that represents the name of a bucket.
   * S3_BUCKET_SHARED_ACCESS - A string that represents an enu
   */
  values?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const simpleCriterionForJobSchema: Schema<SimpleCriterionForJob> = s.object<SimpleCriterionForJob>(
  {
    comparator: s.optional(s.lazy(() => comparatorAmazonMacie2JobsApiSchema)),
    key: s.optional(s.lazy(() => keyAmazonMacie2JobsApiSchema)),
    values: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
