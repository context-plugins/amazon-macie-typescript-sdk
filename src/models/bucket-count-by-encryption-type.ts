import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BucketCountByEncryptionType = {
  /**
   * The total number of buckets whose default encryption settings are configured to encrypt new
   * objects with an KMS key, either an Amazon Web Services managed key or a customer managed key.
   * By default, these buckets encrypt new objects automatically using DSSE-KMS or SSE-KMS
   * encryption.
   */
  kmsManaged?: number;
  /**
   * The total number of buckets whose default encryption settings are configured to encrypt new
   * objects with an Amazon S3 managed key. By default, these buckets encrypt new objects
   * automatically using SSE-S3 encryption.
   */
  s3Managed?: number;
  /**
   * The total number of buckets that don't specify default server-side encryption behavior for new
   * objects. Default encryption settings aren't configured for these buckets.
   */
  unencrypted?: number;
  /**
   * The total number of buckets that Amazon Macie doesn't have current encryption metadata for. For
   * example, the buckets' permissions settings or a quota prevented Macie from retrieving the
   * default encryption settings for the buckets.
   */
  unknown?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bucketCountByEncryptionTypeSchema: Schema<BucketCountByEncryptionType> =
  s.object<BucketCountByEncryptionType>(
    {
      kmsManaged: s.optional(s.int()),
      s3Managed: s.optional(s.int()),
      unencrypted: s.optional(s.int()),
      unknown: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
