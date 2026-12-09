import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ObjectCountByEncryptionType = {
  /**
   * The total number of objects that are encrypted with customer-provided keys. The objects use
   * server-side encryption with customer-provided keys (SSE-C).
   */
  customerManaged?: number;
  /**
   * The total number of objects that are encrypted with KMS keys, either Amazon Web Services
   * managed keys or customer managed keys. The objects use dual-layer server-side encryption or
   * server-side encryption with KMS keys (DSSE-KMS or SSE-KMS).
   */
  kmsManaged?: number;
  /**
   * The total number of objects that are encrypted with Amazon S3 managed keys. The objects use
   * server-side encryption with Amazon S3 managed keys (SSE-S3).
   */
  s3Managed?: number;
  /** The total number of objects that use client-side encryption or aren't encrypted. */
  unencrypted?: number;
  /**
   * The total number of objects that Amazon Macie doesn't have current encryption metadata for.
   * Macie can't provide current data about the encryption settings for these objects.
   */
  unknown?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const objectCountByEncryptionTypeSchema: Schema<ObjectCountByEncryptionType> =
  s.object<ObjectCountByEncryptionType>(
    {
      customerManaged: s.optional(s.int()),
      kmsManaged: s.optional(s.int()),
      s3Managed: s.optional(s.int()),
      unencrypted: s.optional(s.int()),
      unknown: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
