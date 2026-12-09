import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BucketCountPolicyAllowsUnencryptedObjectUploads = {
  /**
   * The total number of buckets that don't have a bucket policy or have a bucket policy that
   * doesn't require server-side encryption of new objects. If a bucket policy exists, the policy
   * doesn't require PutObject requests to include a valid server-side encryption header: the
   * x-amz-server-side-encryption header with a value of AES256 or aws:kms, or the
   * x-amz-server-side-encryption-customer-algorithm header with a value of AES256.
   */
  allowsUnencryptedObjectUploads?: number;
  /**
   * The total number of buckets whose bucket policies require server-side encryption of new
   * objects. PutObject requests for these buckets must include a valid server-side encryption
   * header: the x-amz-server-side-encryption header with a value of AES256 or aws:kms, or the
   * x-amz-server-side-encryption-customer-algorithm header with a value of AES256.
   */
  deniesUnencryptedObjectUploads?: number;
  /**
   * The total number of buckets that Amazon Macie wasn't able to evaluate server-side encryption
   * requirements for. For example, the buckets' permissions settings or a quota prevented Macie
   * from retrieving the requisite data. Macie can't determine whether bucket policies for the
   * buckets require server-side encryption of new objects.
   */
  unknown?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bucketCountPolicyAllowsUnencryptedObjectUploadsSchema: Schema<BucketCountPolicyAllowsUnencryptedObjectUploads> =
  s.object<BucketCountPolicyAllowsUnencryptedObjectUploads>(
    {
      allowsUnencryptedObjectUploads: s.optional(s.int()),
      deniesUnencryptedObjectUploads: s.optional(s.int()),
      unknown: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
