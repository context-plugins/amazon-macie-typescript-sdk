import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BucketPolicy = {
  /**
   * Specifies whether the bucket policy allows the general public to have read access to the
   * bucket.
   */
  allowsPublicReadAccess?: boolean;
  /**
   * Specifies whether the bucket policy allows the general public to have write access to the
   * bucket.
   */
  allowsPublicWriteAccess?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bucketPolicySchema: Schema<BucketPolicy> = s.object<BucketPolicy>(
  {
    allowsPublicReadAccess: s.optional(s.boolean()),
    allowsPublicWriteAccess: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
