import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ResourceStatistics = {
  /** The total amount of data, in bytes, that Amazon Macie has analyzed in the bucket. */
  totalBytesClassified?: number;
  /**
   * The total number of occurrences of sensitive data that Amazon Macie has found in the bucket's
   * objects. This includes occurrences that are currently suppressed by the sensitivity scoring
   * settings for the bucket (totalDetectionsSuppressed).
   */
  totalDetections?: number;
  /**
   * The total number of occurrences of sensitive data that are currently suppressed by the
   * sensitivity scoring settings for the bucket. These represent occurrences of sensitive data that
   * Amazon Macie found in the bucket's objects, but the occurrences were manually suppressed. By
   * default, suppressed occurrences are excluded from the bucket's sensitivity score.
   */
  totalDetectionsSuppressed?: number;
  /** The total number of objects that Amazon Macie has analyzed in the bucket. */
  totalItemsClassified?: number;
  /** The total number of the bucket's objects that Amazon Macie has found sensitive data in. */
  totalItemsSensitive?: number;
  /**
   * The total number of objects that Amazon Macie wasn't able to analyze in the bucket due to an
   * object-level issue or error. For example, an object is a malformed file. This value includes
   * objects that Macie wasn't able to analyze for reasons reported by other statistics in the
   * ResourceStatistics object.
   */
  totalItemsSkipped?: number;
  /**
   * The total number of objects that Amazon Macie wasn't able to analyze in the bucket because the
   * objects are encrypted with a key that Macie can't access. The objects use server-side
   * encryption with customer-provided keys (SSE-C).
   */
  totalItemsSkippedInvalidEncryption?: number;
  /**
   * The total number of objects that Amazon Macie wasn't able to analyze in the bucket because the
   * objects are encrypted with KMS keys that were disabled, are scheduled for deletion, or were
   * deleted.
   */
  totalItemsSkippedInvalidKms?: number;
  /**
   * The total number of objects that Amazon Macie wasn't able to analyze in the bucket due to the
   * permissions settings for the objects or the permissions settings for the keys that were used to
   * encrypt the objects.
   */
  totalItemsSkippedPermissionDenied?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceStatisticsSchema: Schema<ResourceStatistics> = s.object<ResourceStatistics>(
  {
    totalBytesClassified: s.optional(s.int()),
    totalDetections: s.optional(s.int()),
    totalDetectionsSuppressed: s.optional(s.int()),
    totalItemsClassified: s.optional(s.int()),
    totalItemsSensitive: s.optional(s.int()),
    totalItemsSkipped: s.optional(s.int()),
    totalItemsSkippedInvalidEncryption: s.optional(s.int()),
    totalItemsSkippedInvalidKms: s.optional(s.int()),
    totalItemsSkippedPermissionDenied: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
