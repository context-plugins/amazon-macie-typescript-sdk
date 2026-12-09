import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BucketCountByEffectivePermission = {
  /**
   * The total number of buckets that allow the general public to have read or write access to the
   * bucket.
   */
  publiclyAccessible?: number;
  /**
   * The total number of buckets that allow the general public to have read access to the bucket.
   */
  publiclyReadable?: number;
  /**
   * The total number of buckets that allow the general public to have write access to the bucket.
   */
  publiclyWritable?: number;
  /**
   * The total number of buckets that Amazon Macie wasn't able to evaluate permissions settings for.
   * For example, the buckets' policies or a quota prevented Macie from retrieving the requisite
   * data. Macie can't determine whether the buckets are publicly accessible.
   */
  unknown?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bucketCountByEffectivePermissionSchema: Schema<BucketCountByEffectivePermission> =
  s.object<BucketCountByEffectivePermission>(
    {
      publiclyAccessible: s.optional(s.int()),
      publiclyReadable: s.optional(s.int()),
      publiclyWritable: s.optional(s.int()),
      unknown: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
