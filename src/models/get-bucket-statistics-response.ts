import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bucketCountByEffectivePermissionSchema,
  type BucketCountByEffectivePermission,
} from "./bucket-count-by-effective-permission.js";
import {
  bucketCountByEncryptionTypeSchema,
  type BucketCountByEncryptionType,
} from "./bucket-count-by-encryption-type.js";
import {
  bucketCountBySharedAccessTypeSchema,
  type BucketCountBySharedAccessType,
} from "./bucket-count-by-shared-access-type.js";
import {
  bucketCountPolicyAllowsUnencryptedObjectUploadsSchema,
  type BucketCountPolicyAllowsUnencryptedObjectUploads,
} from "./bucket-count-policy-allows-unencrypted-object-uploads.js";
import {
  bucketStatisticsBySensitivitySchema,
  type BucketStatisticsBySensitivity,
} from "./bucket-statistics-by-sensitivity.js";
import { objectLevelStatisticsSchema, type ObjectLevelStatistics } from "./object-level-statistics.js";

export type GetBucketStatisticsResponse = {
  /** The total number of buckets. */
  bucketCount?: number;
  bucketCountByEffectivePermission?: BucketCountByEffectivePermission;
  bucketCountByEncryptionType?: BucketCountByEncryptionType;
  bucketCountByObjectEncryptionRequirement?: BucketCountPolicyAllowsUnencryptedObjectUploads;
  bucketCountBySharedAccessType?: BucketCountBySharedAccessType;
  bucketStatisticsBySensitivity?: BucketStatisticsBySensitivity;
  /**
   * The total number of objects that Amazon Macie can analyze in the buckets. These objects use a
   * supported storage class and have a file name extension for a supported file or storage format.
   */
  classifiableObjectCount?: number;
  /**
   * The total storage size, in bytes, of all the objects that Amazon Macie can analyze in the
   * buckets. These objects use a supported storage class and have a file name extension for a
   * supported file or storage format. If versioning is enabled for any of the buckets, this value
   * is based on the size of the latest version of each applicable object in the buckets. This value
   * doesn't reflect the storage size of all versions of all applicable objects in the buckets.
   */
  classifiableSizeInBytes?: number;
  /**
   * The date and time, in UTC and extended ISO 8601 format, when Amazon Macie most recently
   * retrieved bucket or object metadata from Amazon S3 for the buckets.
   */
  lastUpdated?: Date;
  /** The total number of objects in the buckets. */
  objectCount?: number;
  /**
   * The total storage size, in bytes, of the buckets. If versioning is enabled for any of the
   * buckets, this value is based on the size of the latest version of each object in the buckets.
   * This value doesn't reflect the storage size of all versions of the objects in the buckets.
   */
  sizeInBytes?: number;
  /**
   * The total storage size, in bytes, of the objects that are compressed (.gz, .gzip, .zip) files
   * in the buckets. If versioning is enabled for any of the buckets, this value is based on the
   * size of the latest version of each applicable object in the buckets. This value doesn't reflect
   * the storage size of all versions of the applicable objects in the buckets.
   */
  sizeInBytesCompressed?: number;
  unclassifiableObjectCount?: ObjectLevelStatistics;
  unclassifiableObjectSizeInBytes?: ObjectLevelStatistics;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getBucketStatisticsResponseSchema: Schema<GetBucketStatisticsResponse> =
  s.object<GetBucketStatisticsResponse>(
    {
      bucketCount: s.optional(s.int()),
      bucketCountByEffectivePermission: s.optional(s.lazy(() => bucketCountByEffectivePermissionSchema)),
      bucketCountByEncryptionType: s.optional(s.lazy(() => bucketCountByEncryptionTypeSchema)),
      bucketCountByObjectEncryptionRequirement: s.optional(
        s.lazy(() => bucketCountPolicyAllowsUnencryptedObjectUploadsSchema),
      ),
      bucketCountBySharedAccessType: s.optional(s.lazy(() => bucketCountBySharedAccessTypeSchema)),
      bucketStatisticsBySensitivity: s.optional(s.lazy(() => bucketStatisticsBySensitivitySchema)),
      classifiableObjectCount: s.optional(s.int()),
      classifiableSizeInBytes: s.optional(s.int()),
      lastUpdated: s.optional(s.dateTime()),
      objectCount: s.optional(s.int()),
      sizeInBytes: s.optional(s.int()),
      sizeInBytesCompressed: s.optional(s.int()),
      unclassifiableObjectCount: s.optional(s.lazy(() => objectLevelStatisticsSchema)),
      unclassifiableObjectSizeInBytes: s.optional(s.lazy(() => objectLevelStatisticsSchema)),
    },
    { additionalProperties: s.json() },
  );
