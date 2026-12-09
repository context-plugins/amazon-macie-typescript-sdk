import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeSchema, type Type } from "./type.js";

export type BucketServerSideEncryption = {
  /**
   * The Amazon Resource Name (ARN) or unique identifier (key ID) for the KMS key that's used by
   * default to encrypt objects that are added to the bucket. This value is null if the bucket is
   * configured to use an Amazon S3 managed key to encrypt new objects.
   */
  kmsMasterKeyId?: string;
  /**
   * The server-side encryption algorithm that's used by default to encrypt objects that are added
   * to the bucket. Possible values are: AES256 - New objects use SSE-S3 encryption. They're
   * encrypted with an Amazon S3 managed key. aws:kms - New objects use SSE-KMS encryption. They're
   * encrypted with an KMS key (kmsMasterKeyId), either an Amazon Web Services managed key or a
   * customer managed key. aws:kms:dsse - New objects use DSSE-KMS encryption. They're encrypted
   * with an KMS key (kmsMasterKeyId), either an Amazon Web Services managed key or a customer
   * managed key. NONE - The bucket's default encryptio
   */
  type?: Type;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bucketServerSideEncryptionSchema: Schema<BucketServerSideEncryption> =
  s.object<BucketServerSideEncryption>(
    {
      kmsMasterKeyId: s.optional(s.string()),
      type: s.optional(s.lazy(() => typeSchema)),
    },
    { additionalProperties: s.json() },
  );
