import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SensitivityAggregations = {
  /**
   * The total storage size, in bytes, of all the objects that Amazon Macie can analyze in the
   * buckets. These objects use a supported storage class and have a file name extension for a
   * supported file or storage format. If versioning is enabled for any of the buckets, this value
   * is based on the size of the latest version of each applicable object in the buckets. This value
   * doesn't reflect the storage size of all versions of all applicable objects in the buckets.
   */
  classifiableSizeInBytes?: number;
  /**
   * The total number of buckets that are publicly accessible due to a combination of permissions
   * settings for each bucket.
   */
  publiclyAccessibleCount?: number;
  /** The total number of buckets. */
  totalCount?: number;
  /**
   * The total storage size, in bytes, of the buckets. If versioning is enabled for any of the
   * buckets, this value is based on the size of the latest version of each object in the buckets.
   * This value doesn't reflect the storage size of all versions of the objects in the buckets.
   */
  totalSizeInBytes?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sensitivityAggregationsSchema: Schema<SensitivityAggregations> =
  s.object<SensitivityAggregations>(
    {
      classifiableSizeInBytes: s.optional(s.int()),
      publiclyAccessibleCount: s.optional(s.int()),
      totalCount: s.optional(s.int()),
      totalSizeInBytes: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
