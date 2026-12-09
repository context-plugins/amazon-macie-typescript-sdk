import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type S3Destination = {
  /** The name of the bucket. This must be the name of an existing general purpose bucket. */
  bucketName: string;
  /**
   * The unique identifier (ID) for the Amazon Web Services account that owns the bucket. This must
   * be the ID for the account that owns the specified bucket.
   */
  expectedBucketOwner?: string;
  /**
   * The path prefix to use in the path to the location in the bucket. This prefix specifies where
   * to store classification results in the bucket.
   */
  keyPrefix?: string;
  /**
   * The Amazon Resource Name (ARN) of the customer managed KMS key to use for encryption of the
   * results. This must be the ARN of an existing, symmetric encryption KMS key that's enabled in
   * the same Amazon Web Services Region as the bucket.
   */
  kmsKeyArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3DestinationSchema: Schema<S3Destination> = s.object<S3Destination>(
  {
    bucketName: s.string(),
    expectedBucketOwner: s.optional(s.string()),
    keyPrefix: s.optional(s.string()),
    kmsKeyArn: s.string(),
  },
  { additionalProperties: s.json() },
);
